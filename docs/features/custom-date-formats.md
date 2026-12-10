---
title: Custom Date Formats
---

Use .NET custom date format strings to control how dates are displayed by settings such as **Default Date Automatic Format** in the [Options window](./options/options-window-standard.md#results---grid).

Combine the day, month, and year specifiers below to create a format such as `yyyy-MM-dd` or `dd MMM yyyy`. These examples use **Monday, 1 June 2009**, with English (United States) culture settings and the Gregorian calendar. Day and month names depend on the culture used for formatting.

## Day

| Specifier | Meaning | Example |
| --- | --- | --- |
| `d` | Day of the month without a leading zero | `1` |
| `dd` | Day of the month with two digits | `01` |
| `ddd` | Abbreviated weekday name | `Mon` |
| `dddd` | Full weekday name | `Monday` |

## Month

| Specifier | Meaning | Example |
| --- | --- | --- |
| `M` | Month number without a leading zero | `6` |
| `MM` | Month number with two digits | `06` |
| `MMM` | Abbreviated month name | `Jun` |
| `MMMM` | Full month name | `June` |

:::tip
Format specifiers are case-sensitive. Use uppercase `M` for months; lowercase `m` represents minutes.
:::

## Year

| Specifier | Meaning | Example |
| --- | --- | --- |
| `y` | Last two digits of the year without a leading zero | `9` |
| `yy` | Last two digits of the year with a leading zero if needed | `09` |
| `yyy` | Year with at least three digits | `2009` |
| `yyyy` | Year with at least four digits | `2009` |

## Common formats

| Format | Example |
| --- | --- |
| `yyyy-MM-dd` | `2009-06-01` |
| `dd/MM/yyyy` | `01/06/2009` |
| `MM/dd/yyyy` | `06/01/2009` |
| `d MMM yyyy` | `1 Jun 2009` |
| `dddd, d MMMM yyyy` | `Monday, 1 June 2009` |

The `/` character uses the current culture's date separator, which may not be a slash. To require a literal slash, enclose it in single quotes, for example `dd'/'MM'/'yyyy`.

:::note[Single-character formats]
When used alone, a single character such as `d`, `M`, or `y` is interpreted as a .NET **standard** format rather than a custom date component. To display just that component, prefix it with `%`: `%d` produces `1`, `%M` produces `6`, and `%y` produces `9` for the example date.
:::

## Full reference

For the complete list of specifiers, including times, fractional seconds, time zones, escaping, and culture-specific behavior, see [Custom date and time format strings on Microsoft Learn](https://learn.microsoft.com/en-us/dotnet/standard/base-types/custom-date-and-time-format-strings).
