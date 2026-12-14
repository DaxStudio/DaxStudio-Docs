$npm = (Get-Command npm.cmd -ErrorAction Stop).Source
$maxAttempts = 5

for ($attempt = 1; $attempt -le $maxAttempts; $attempt++) {
    $output = & $npm audit --json
    $auditExitCode = $LASTEXITCODE
    $json = $output -join "`n"

    if ($auditExitCode -eq 0) {
        Write-Output $json
        exit 0
    }

    # Fail explicitly if npm didn't return the expected JSON.
    $report = ConvertFrom-Json -InputObject $json -ErrorAction Stop
    $rateLimited = $report.error.code -eq 'E429' -or
                   $report.error.statusCode -eq 429

    if (-not $rateLimited -or $attempt -eq $maxAttempts) {
        Write-Output $json
        exit $auditExitCode
    }

    $delay = [int][Math]::Min(600, 60 * [Math]::Pow(2, $attempt - 1))
    $delay += Get-Random -Minimum 0 -Maximum 16

    Write-Warning "Audit rate-limited (attempt $attempt/$maxAttempts). Retrying in $delay seconds."
    Start-Sleep -Seconds $delay
}