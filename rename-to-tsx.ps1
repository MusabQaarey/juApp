# Get all .js files in the app directory, excluding node_modules
$jsFiles = Get-ChildItem -Path "d:\Ju_App\app" -Recurse -Filter "*.js" -File | 
           Where-Object { $_.FullName -notmatch 'node_modules' }

foreach ($file in $jsFiles) {
    $newName = $file.FullName -replace '\.js$','.tsx'
    Write-Host "Renaming $($file.FullName) to $newName"
    Rename-Item -Path $file.FullName -NewName $newName -Force
}

Write-Host "All .js files have been renamed to .tsx"
