<#
.SYNOPSIS
  Upload repository files in batches (PowerShell version).

USAGE
  .\upload_batches.ps1 -RepoUrl "https://github.com/your-username/your-repo.git"

Note: If the repo already has an 'origin' remote, the script will use it.
      Otherwise provide -RepoUrl or run 'git remote add origin <url>' manually.
#>

param(
  [string]$RepoUrl = "https://github.com/AL-PARITOSH/Birthday-bash.git",
  [int]$BatchSize = 1000,
  [string]$BranchName = "main",
  [string]$CommitMessagePrefix = "Batch commit"
)

Set-StrictMode -Version Latest

if (-not (Test-Path -Path '.git' -PathType Container)) {
  Write-Host "Initializing new git repository..."
  git init
} else {
  Write-Host "Existing git repository detected."
}

$originExists = $false
try {
  $originUrl = git remote get-url origin 2>$null
  if ($LASTEXITCODE -eq 0) { $originExists = $true }
} catch {
}

if ($originExists) {
  Write-Host "Using existing remote 'origin': $originUrl"
} else {
  if ($RepoUrl -eq 'REPLACE_WITH_YOUR_REPO_URL' -or [string]::IsNullOrWhiteSpace($RepoUrl)) {
    Write-Error "No 'origin' remote found and RepoUrl not provided. Set -RepoUrl or run 'git remote add origin <url>' manually."
    exit 1
  }
  git remote add origin $RepoUrl
  Write-Host "Added remote origin: $RepoUrl"
}

git branch -M $BranchName

# Collect files (exclude .git)
$files = Get-ChildItem -Recurse -File | Where-Object { $_.FullName -notmatch '\.git\\' } | ForEach-Object {
  $rel = $_.FullName.Substring((Get-Location).Path.Length).TrimStart('\')
  ('./' + $rel) -replace '\\','/'
}

$total = $files.Count
Write-Host "Total files to add: $total"

for ($i = 0; $i -lt $total; $i += $BatchSize) {
  $end = [math]::Min($i + $BatchSize - 1, $total - 1)
  $slice = $files[$i..$end]

  git add -- $slice

  $batchNum = [int]([math]::Floor($i / $BatchSize)) + 1
  $commit = git commit -m "$CommitMessagePrefix $batchNum" 2>$null
  if ($LASTEXITCODE -eq 0) {
    Write-Host "Committed batch $batchNum (items $($i + 1) to $($end + 1))"
  } else {
    Write-Host "Nothing to commit in batch $batchNum"
  }
}

Write-Host "Pushing commits to origin/$BranchName..."
git push -u origin $BranchName
Write-Host "All files pushed (or updated) successfully!"
