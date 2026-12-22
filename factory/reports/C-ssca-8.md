# C-ssca-8 — Course chapter 53 (300-740 SSCA v2.0), English only

| File (`content/ssca/course/chapters/`) | Objectives | Words (`wc -w`) |
| --- | --- | --- |
| `53-xdr-splunk-integration.en.md` | 5.4.1 | 2,186 |

`check-cert.ts` on the chapter: 0 problems.

## Sources read (2026-12-22), for `references:` in course.yaml (not edited)

- XDR help, https://docs.xdr.security.cisco.com/Content/ : `Integrations/cisco-secure-access-integration.htm`, `Integrations/splunk-enterprise-integration.htm`, `Administration/cisco-third-party-integrations-and-capabilities.htm`, `Incidents/detections.htm`, `pivot-menu.htm`
- https://developer.cisco.com/docs/cloud-security/ : `cisco-cloud-security-add-on-for-splunk/`, `cisco-cloud-security-app-for-splunk/`, `secure-access-api-reference-admin-splunk-push-security-events-overview/` (WebFetch, extracts)
- Secure Access help, `https://securitydocs.cisco.com/docs/csa/olh/<number>.dita`: 161097, 161102, 169734, 169735, 160616, 160597 (push, webhooks, alert rules); 118897, 121202, 121203, 121213, 121201 (logging, buckets, folders)
- help.splunk.com: HTTP Event Collector pages (setup, event format)

## Doubts (no question should depend on them)

1. **Names.** The documentation on developer.cisco.com still has "cloud-security" in its addresses, and page 121232 says "Cisco Cloud Security App for Splunk". The chapter uses the current names, Cisco Secure Access App and Add-On. They differ from the Cisco Security Cloud app that SCOR describes.
2. **Token in the password field** comes from the add-on's page; the Secure Access pages speak only of Basic authentication with a user name and a password. One webhook page also mentions OAuth 2.0 and tokens, without detail: do not ask which methods exist.
3. **API key permissions in XDR.** The XDR page names four functions; the exact list of scopes is in the integration guide inside the product, not read. "The workflow fails because the key lacks the write permission" follows from the read and write scopes of the API, not from a documented XDR error.
4. **Blocking.** The XDR pivot menu documents "investigate an IP" for Secure Access. "Block this domain" belongs to the Umbrella Enforcement integration, so the chapter speaks of a workflow and a destination list.
5. **Pages not read:** the API scopes page and the general push events page of developer.cisco.com did not answer (timeout). The chapter gives no event schema.
6. **Troubleshooting table:** some causes are deductions from the documented settings (new key not entered, wrong prefix). The collector address in the exhibit uses the Splunk default port 8088, with a documentation host name.

## Deviations

- No page of `www.cisco.com` was needed for this chapter.
- No instruction addressed to an AI was seen in the pages.
- Left out: Umbrella, licence tiers (the XDR table gives them), Splunk SOAR and Enterprise Security (SCOR), Cisco Security Cloud app.

## Chapter to complete / correct

None.
