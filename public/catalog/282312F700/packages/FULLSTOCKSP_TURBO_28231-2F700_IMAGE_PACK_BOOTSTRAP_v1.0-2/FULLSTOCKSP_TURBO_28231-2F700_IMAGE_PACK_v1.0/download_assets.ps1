$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$ManifestPath = Join-Path $Root "assets_manifest.json"
$Manifest = Get-Content -Raw -Encoding UTF8 $ManifestPath | ConvertFrom-Json
$AssetsRoot = Join-Path $Root "assets"
$ImagesRoot = Join-Path $AssetsRoot "images"
New-Item -ItemType Directory -Force -Path (Join-Path $ImagesRoot "part") | Out-Null
New-Item -ItemType Directory -Force -Path (Join-Path $ImagesRoot "vehicles") | Out-Null

$ok = 0
$failed = @()
foreach ($item in $Manifest.assets) {
    $folder = Join-Path $ImagesRoot ($item.folder -replace '^images/', '')
    New-Item -ItemType Directory -Force -Path $folder | Out-Null
    $dest = Join-Path $folder $item.filename
    Write-Host "Downloading $($item.asset_id): $($item.filename)" -ForegroundColor Cyan
    try {
        Invoke-WebRequest -Uri $item.source_url -OutFile $dest -Headers @{ "User-Agent" = "Mozilla/5.0 FULLSTOCKSP-ImagePack/1.0" } -TimeoutSec 90
        $bytes = [System.IO.File]::ReadAllBytes($dest)
        if ($bytes.Length -lt 5000) { throw "Downloaded file is unexpectedly small ($($bytes.Length) bytes)." }
        if ($item.filename.ToLower().EndsWith('.jpg')) {
            if ($bytes.Length -lt 3 -or $bytes[0] -ne 0xFF -or $bytes[1] -ne 0xD8 -or $bytes[2] -ne 0xFF) {
                throw "File does not have a JPEG signature."
            }
        }
        $sha = (Get-FileHash -Algorithm SHA256 -Path $dest).Hash.ToLower()
        $item | Add-Member -NotePropertyName downloaded_bytes -NotePropertyValue $bytes.Length -Force
        $item | Add-Member -NotePropertyName sha256 -NotePropertyValue $sha -Force
        $item | Add-Member -NotePropertyName download_status -NotePropertyValue "DOWNLOADED" -Force
        $ok++
        Write-Host "  OK ($($bytes.Length) bytes)" -ForegroundColor Green
    }
    catch {
        if (Test-Path $dest) { Remove-Item $dest -Force }
        $failed += "$($item.asset_id): $($_.Exception.Message)"
        $item | Add-Member -NotePropertyName download_status -NotePropertyValue "FAILED" -Force
        $item | Add-Member -NotePropertyName download_error -NotePropertyValue $_.Exception.Message -Force
        Write-Host "  FAILED: $($_.Exception.Message)" -ForegroundColor Red
    }
}

$finalManifest = [ordered]@{
  package_id = $Manifest.package_id
  version = "1.0"
  created_local = (Get-Date).ToString("o")
  assets = $Manifest.assets
  notes = $Manifest.important_notes
}
$finalManifest | ConvertTo-Json -Depth 12 | Set-Content -Encoding UTF8 (Join-Path $ImagesRoot "images_manifest.json")

if ($ok -eq 0) {
    throw "No images were downloaded. No final ZIP was created. Check internet access and try again."
}

$outZip = Join-Path $Root "FULLSTOCKSP_TURBO_28231-2F700_IMAGES_v1.0.zip"
$shaFile = "$outZip.sha256"
if (Test-Path $outZip) { Remove-Item $outZip -Force }
Compress-Archive -Path $AssetsRoot -DestinationPath $outZip -CompressionLevel Optimal
$zipHash = (Get-FileHash -Algorithm SHA256 -Path $outZip).Hash.ToLower()
"$zipHash  $(Split-Path -Leaf $outZip)" | Set-Content -Encoding ASCII $shaFile

Write-Host ""
Write-Host "Downloaded: $ok / $($Manifest.assets.Count)" -ForegroundColor Green
Write-Host "Final archive: $outZip" -ForegroundColor Green
Write-Host "SHA-256: $zipHash" -ForegroundColor Green
if ($failed.Count -gt 0) {
    Write-Host "Some images failed:" -ForegroundColor Yellow
    $failed | ForEach-Object { Write-Host " - $_" -ForegroundColor Yellow }
    Write-Host "The ZIP contains only successfully downloaded files. Check images_manifest.json for statuses." -ForegroundColor Yellow
}
