# Reporting a security issue

Use **Security → Report a vulnerability** on the [repository security page](https://github.com/jozef-barton/home-reactor/security) to contact the maintainer privately. If that button is unavailable, use an existing private channel with the maintainer or open an issue asking only for a private contact method. Do not put vulnerability details in an issue, PR or public fork.

Include the affected version or commit, the smallest fictional example, required user permissions, impact and steps to reproduce in a disposable environment. Omit tokens, session data, installation URLs, device identifiers, photos and real configuration. If you exposed a credential, revoke it at the source.

The current `main` branch is the maintenance target. Mention whether an older version is affected too. Please coordinate disclosure privately while a fix and recovery instructions are prepared.

Home Reactor runs with the signed-in user's privileges. Only install trusted scripts and custom cards. Access control belongs on the server; a hidden card or route is not a permission boundary.
