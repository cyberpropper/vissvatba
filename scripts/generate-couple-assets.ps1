$ErrorActionPreference = "Stop"

Add-Type -AssemblyName System.Drawing

$projectRoot = Split-Path -Parent $PSScriptRoot
$outputRoot = Join-Path $projectRoot "public\couples"

function Decode-Utf8Base64 {
  param([string]$Value)
  return [System.Text.Encoding]::UTF8.GetString([System.Convert]::FromBase64String($Value))
}

$realRoot = Decode-Utf8Base64 "0YTQvtGC0L4g0YHQstCw0LTQtdCx"
$editorialRoot = Decode-Utf8Base64 "0YTQvtGC0L4g0YHQstCw0LTQtdCxINC/0L7Qv9GD0LvRj9GA0L3Ri9GFINC70LjRh9C90L7RgdGC0LXQuQ=="

$sets = @(
  @{ Root = $realRoot; Folder = (Decode-Utf8Base64 "0JLQu9Cw0LTQuNC80LjRgCDQuCDQkNC90LDRgdGC0LDRgdC40Y8="); Slug = "vladimir-anastasia"; Picks = @(1, 2, 4, 7, 8, 9) },
  @{ Root = $realRoot; Folder = (Decode-Utf8Base64 "0JLQvtCy0LAg0Lgg0J/QsNC70LjQvdCw"); Slug = "vova-polina"; Picks = @(2, 3, 5, 6, 7, 8) },
  @{ Root = $realRoot; Folder = (Decode-Utf8Base64 "0LPQu9C10LEg0Lgg0LzQsNGA0LjRjw=="); Slug = "gleb-maria"; Picks = @(1, 3, 4, 5, 7, 9) },
  @{ Root = $realRoot; Folder = (Decode-Utf8Base64 "0JTQsNC90LjQu9CwINC4INCc0LDRgNC40Y8="); Slug = "danila-maria"; Picks = @(1, 3, 4, 5, 8, 9) },
  @{ Root = $realRoot; Folder = (Decode-Utf8Base64 "0JrRgNC40YHRgtC40L3QsCDQuCDQndC40LrQuNGC0LA="); Slug = "kristina-nikita"; Picks = @(1, 2, 3, 5, 7, 9) },
  @{ Root = $realRoot; Folder = (Decode-Utf8Base64 "0JzQuNGF0LDQuNC7INC4INCa0YDQuNGB0YLQuNC90LA="); Slug = "mikhail-kristina"; Picks = @(3, 4, 5, 6, 7, 8) },
  @{ Root = $realRoot; Folder = (Decode-Utf8Base64 "0J3QuNC60LjRgtCwINC4INCu0LvQuNGP"); Slug = "nikita-yulia"; Picks = @(1, 2, 4, 5, 7, 9) },
  @{ Root = $realRoot; Folder = (Decode-Utf8Base64 "0J/QvtC70LjQvdCwINC4INCQ0LvQtdC60YHQsNC90LTRgA=="); Slug = "polina-alexander"; Picks = @(1, 2, 5, 6, 7, 9) },
  @{ Root = $realRoot; Folder = (Decode-Utf8Base64 "0KHQtdGA0LPQtdC5INC4INCU0LDRgNGM0Y8="); Slug = "sergey-darya"; Picks = @(1, 2, 3, 4, 7, 9) },
  @{ Root = $editorialRoot; Folder = "MrBeast"; Slug = "jimmy-thea"; Picks = @(1, 3, 5, 6, 8, 9) },
  @{ Root = $editorialRoot; Folder = (Decode-Utf8Base64 "0JTRg9CwINCb0LjQv9CwINC4INCa0LDQu9C70YPQvCDQotC10YDQvdC10YA="); Slug = "dua-callum"; Picks = @(4, 5, 8, 11, 13, 18) },
  @{ Root = $editorialRoot; Folder = (Decode-Utf8Base64 "0JjQtNCwINCT0LDQu9C40Ycg0Lgg0J7Qu9C10LMg0JvQtdC00LLQuNGH"); Slug = "ida-oleg"; Picks = @(1, 2, 3, 5, 7, 8) },
  @{ Root = $editorialRoot; Folder = (Decode-Utf8Base64 "0JrRjdC90LTQuNGBINCQ0LrQutC+0LvQsCDQuCDQodGC0LjQstC10L0g0JrRgNGO0LPQtdGA"); Slug = "candice-steven"; Picks = @(1, 2, 3, 5, 7, 8) }
)

$jpegCodec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() |
  Where-Object { $_.MimeType -eq "image/jpeg" }
$encoderParams = New-Object System.Drawing.Imaging.EncoderParameters 1
$encoderParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter(
  [System.Drawing.Imaging.Encoder]::Quality,
  [long]84
)

function Save-OptimizedJpeg {
  param(
    [string]$Source,
    [string]$Destination
  )

  $sourceImage = [System.Drawing.Image]::FromFile($Source)
  try {
    if ($sourceImage.PropertyIdList -contains 0x0112) {
      $orientation = $sourceImage.GetPropertyItem(0x0112).Value[0]
      switch ($orientation) {
        3 { $sourceImage.RotateFlip([System.Drawing.RotateFlipType]::Rotate180FlipNone) }
        6 { $sourceImage.RotateFlip([System.Drawing.RotateFlipType]::Rotate90FlipNone) }
        8 { $sourceImage.RotateFlip([System.Drawing.RotateFlipType]::Rotate270FlipNone) }
      }
    }

    $maxWidth = 1800
    $maxHeight = 2200
    $scale = [Math]::Min(1, [Math]::Min($maxWidth / $sourceImage.Width, $maxHeight / $sourceImage.Height))
    $width = [Math]::Max(1, [int][Math]::Round($sourceImage.Width * $scale))
    $height = [Math]::Max(1, [int][Math]::Round($sourceImage.Height * $scale))

    $bitmap = New-Object System.Drawing.Bitmap $width, $height
    try {
      $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
      try {
        $graphics.Clear([System.Drawing.Color]::White)
        $graphics.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
        $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
        $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
        $graphics.DrawImage($sourceImage, 0, 0, $width, $height)
      }
      finally {
        $graphics.Dispose()
      }
      $bitmap.Save($Destination, $jpegCodec, $encoderParams)
    }
    finally {
      $bitmap.Dispose()
    }
  }
  finally {
    $sourceImage.Dispose()
  }
}

New-Item -ItemType Directory -Path $outputRoot -Force | Out-Null

foreach ($set in $sets) {
  $sourceDir = Join-Path $projectRoot (Join-Path $set.Root $set.Folder)
  $destinationDir = Join-Path $outputRoot $set.Slug
  New-Item -ItemType Directory -Path $destinationDir -Force | Out-Null

  $images = @(Get-ChildItem -LiteralPath $sourceDir -File |
    Where-Object { $_.Extension -match "(?i)^\.jpe?g$" } |
    Sort-Object Name)

  for ($i = 0; $i -lt $set.Picks.Count; $i++) {
    $sourceIndex = $set.Picks[$i] - 1
    if ($sourceIndex -lt 0 -or $sourceIndex -ge $images.Count) {
      throw "Image index $($set.Picks[$i]) is invalid for $($set.Folder)."
    }

    $destination = Join-Path $destinationDir (("{0:D2}" -f ($i + 1)) + ".jpg")
    Save-OptimizedJpeg -Source $images[$sourceIndex].FullName -Destination $destination
  }

  Write-Output "$($set.Slug): $($set.Picks.Count) images"
}

$encoderParams.Dispose()
