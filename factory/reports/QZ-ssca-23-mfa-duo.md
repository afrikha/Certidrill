# QZ-ssca-23-mfa-duo — end-of-chapter quiz, 2026-12-22

10 questions, objective 2.3.1: 5 single, 2 multi, 2 dragdrop, 1 ordering. `check-quiz.ts`: 0 problem, 0 warning. The right answer is the longest option in none of the five `single` questions.

## Sources

duo.com/docs, full text (curl): authentication-methods-security-guide, policy, risk-based-auth, administration-users, passwordless, universal-prompt, adminapi (authentication log reasons).

## Doubts

- `ssca-qz-23-07`: Duo's page lists what proximity verification requires (Universal Prompt, Windows or macOS, Duo Desktop, Bluetooth) and excludes RADIUS through the proxy, Windows Logon, Linux and ChromeOS. The use of the security key on Linux is given in the stem.
- `ssca-qz-23-08`: the documentation gives the pattern, the step-up, the allowed methods and the end of the restriction; the story around them is fictional.
- `ssca-qz-23-09`: that Duo starts only after a correct password is given in the stem.
- No question on the default length of the code or on Duo Desktop authentication as phishing-resistant; the exhibit of question 10 shows it as not allowed.

## Chapter to complete / correct

- Chapter 23, "Policies apply at four levels, and the most specific wins **setting by setting**: application and group, application, user group, global.": correct; add that a user-group policy ranks **below** an application policy, which surprises. https://duo.com/docs/policy
- Chapter 23, "Risk-based factor selection", "Verified Duo Push with a code": add Duo Desktop authentication, bypass codes and Yubico OTP passcodes to the methods accepted during a step-up. https://duo.com/docs/risk-based-auth
- Chapter 23, bypass code: add that a session remembered after a bypass code can last longer than the code, and that the user must have an enrolled authenticator. https://duo.com/docs/administration-users
- Chapter 23, log extract, "**chen** is in Bypass status": see Q-ssca-2a (the reason `bypass_user`), not used here.
