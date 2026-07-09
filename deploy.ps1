$ErrorActionPreference = "Stop"

$projectName = "my-aws-project"
$bucketName  = "my-aws-project-987654321"

Write-Host "Cleaning dist folder..."
Remove-Item -Recurse -Force ".\dist\$projectName" -ErrorAction SilentlyContinue

Write-Host "Building Angular app (production)..."
ng build --configuration production

$dist = ".\dist\$projectName\browser"

if (-not (Test-Path $dist)) {
    Write-Error "Build output not found"
    exit 1
}

Write-Host "Syncing to S3..."
aws s3 sync $dist "s3://$bucketName/" --delete

Write-Host "Listing bucket root:"
aws s3 ls "s3://$bucketName/"

$indexExists = aws s3 ls "s3://$bucketName/index.html" 2>$null
if (-not $indexExists) {
    Write-Warning "index.html NOT found at bucket root"
} else {
    Write-Host "index.html found at bucket root"
}
