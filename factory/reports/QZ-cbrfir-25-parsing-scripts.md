# QZ-cbrfir-25-parsing-scripts

10 questions: 7 `single`, 1 `dragdrop`, 1 `ordering`, 1 `multi` (three answers). Objective 2.5.1 for all. Languages: Bash (1, 2, 7), Python (1, 3, 6, 10), PowerShell (9); Cisco sources in 4, 5, 6 and 8. The correct answer is the longest option in 0 of 7 `single`.

## Checks made

- Run locally with invented data: the comma problem (1), the counts of `grep` (2), `DictReader` without a header (3), the ASA pattern on the three sample lines (6), the six commands (7), every time conversion (8), the script of question 10 with the time zone set to UTC+1 (0 matches; still 0 with only one of the two corrections; 1 match and 1 skipped event with all of them).
- The counts of questions 6 and 9 are invented.

## Doubts and unverified facts

- Question 9: PowerShell is not available here, so the script was not run. The positions of `IpAddress` and `IpPort` were counted in the event XML of the two Microsoft Learn pages (index 19 is `IpPort` in 4624 and `IpAddress` in 4625). That `Properties` follows the order of the XML rests on general knowledge; the .NET page only says that it returns a list.
- Question 6: WebFetch returned a damaged format line for message 106023, on the ASA page and on the Threat Defense page. The ASA page confirms that user identity information is added when it is known. The place of the user name, directly after the port, is from general knowledge; the exhibit gives the lines.
- Question 4: the header names and their meaning are on the Secure Endpoint overview page. The page does not say to wait and repeat the request; this follows from "Number of seconds before the limit is reset". The value 840 is invented.
- Question 8: milliseconds are documented for Umbrella. Seconds for Secure Endpoint come from the chapter, and the exhibit gives the reference value.
- Question 5: that `activity/dns` is made for targeted searches comes from the chapter. The page read documents `limit` and `offset`, and no maximum.
- The points noted as unsettled for this chapter (record limits of Secure Network Analytics, AND / OR rule of the Secure Endpoint filter, column order of the Umbrella log) are not used.

## Chapter to complete / correct

`25-parsing-scripts`: no error found in the points tested. Still open from Q-cbrfir-2c: "By default a query returns 1,000 records (10,000 at most)" and "criteria of different types are combined with AND, several values of the same type with OR"; not confirmed here either. Suggested additions:

- Section `python`, "one message was a denied ICMP packet, which has a type and a code instead of ports": add that a line with a user name after the port does not match this pattern either, so the unparsed lines must be read, not only counted. Source: https://www.cisco.com/c/en/us/td/docs/security/asa/syslog/asa-syslog/syslog-messages-101001-to-199021.html (message 106023, user identity information).
- Section `powershell`, "The fields are read by **name** in the XML, not by position in the displayed message": add the reason, "the list of fields differs between events: the source address is not at the same position in 4624 and 4625". Sources: https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4624 and https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4625
- Section `bash`: add `uniq -u` (lines that appear once) and `uniq -d` (repeated lines), useful to find rare values. Source: https://man7.org/linux/man-pages/man1/uniq.1.html
- Section `cisco-sources`, "slow down on HTTP 429": add "`X-RateLimit-Reset` gives the number of seconds to wait". Source: https://developer.cisco.com/docs/secure-endpoint/overview/
- Same section, "use the export to an S3 bucket": add that a bucket managed by Cisco keeps the logs for 30 days at most. Source: https://www.cisco.com/c/en/us/support/docs/security/umbrella/224937-guide-to-centralized-umbrella-log.html
- Section `join`, "The conversion matters": add that `datetime.fromtimestamp` without `tz` returns the local time of the workstation. Source: https://docs.python.org/3/library/datetime.html
- Same section, "Compare in lowercase": add that `Get-FileHash` writes the hash in uppercase. Source: https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/get-filehash
