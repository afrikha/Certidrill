# QZ-wlsi-23-avc — report (2026-12-23)

10 questions, objective 2.3.1: single 7, multi 2, dragdrop 1. Difficulty 1, 1, 2, 2, 2, then 3. Check: `1 quiz file(s), 0 problem(s), 0 warning(s)`. The right answer is the longest option in 1 of the 7 `single` questions, by 2 characters.

## Sources read (www.cisco.com with WebFetch: extracts and paraphrases)

- 17.18 configuration guide: Application Visibility and Control, Quality of Service
- Support notes 222242 (AVC) and 215441 (rate limits, not cited)
- Best practices guide `c9800-best-practices.html`, from character 100,000 to the end

## Doubts and choices

- **AVC in a wireless QoS policy**: the AVC chapter and note 222242 say that NBAR-based QoS policies are allowed on wired physical ports only, while the QoS chapter, note 215441 and the control section of the AVC chapter use `match protocol` in wireless policies. As in the mock-exam questions, the quiz follows the last ones (questions 5, 6, 7, 9 and 10). No question tests the restriction.
- Question 6: per flow with local switching when the policy map has another class than the default one (QoS chapter). The policy map is in the exhibit.
- Question 7: 3 + 0 + 8 is arithmetic on the policy map, not an example of Cisco. The stem says that the file matches none of the first two classes.
- Question 8: only the two documented conditions are used (local exporter, fixed name of the class map). The question doesn't say which clients are reanchored, since the chapter's sentence is wrong (see below).
- Question 10: "one AVC profile per access point in FlexConnect" comes from the best practices guide. That a centrally switched WLAN of a FlexConnect access point is processed on the controller comes from note 222242; no page read says explicitly that this WLAN doesn't count in the limit of one profile. The chapter teaches this design.
- Not tested: IPv6 in FlexConnect (the pages disagree), number of applications (1,400 or 1,500), `match-all` example of note 215441.

## Chapter to complete / correct

Chapter `23-avc` (source for all: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_avc_ewlc.html):

- section `selective-reanchoring`, already in Q-wlsi-2b and confirmed: "a client that runs one of the listed voice or video applications is anchored again on the new controller when it roams." The guide says that clients are deauthenticated, to be reanchored, when they do **not** send traffic of the listed applications while they roam. To add: not with guest tunneling or export anchor; a class map with another name is ignored.
- section `configure-visibility`, already in Q-wlsi-2b and confirmed by a second reading: "The **monitor** uses the ready-made record `wireless avc ipv4 basic`." To complete: this command isn't supported in FlexConnect or fabric modes, where `record wireless avc basic` is used. The quiz uses the IPv4 form in local mode only (question 3; in question 2 it is a wrong option).
- to add: the limits per application coexist with per-client downstream rate limiting, and "The per-client limits take precedence over the per-application rate limits." (no question combines the two mechanisms); also the classes by `match protocol attribute` (category, sub-category, application-group).

No mock-exam question of 2.3.1 was found wrong.

## Access and rules

- Every www.cisco.com WebFetch for this chapter was alone in its message (one slip for note 222241: see the report of chapter 21). No `curl` on that site.
- No refusal, no instruction addressed to an AI in the extracts. No git, no sub-agent.
