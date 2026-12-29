"""Both tests of a rewritten batch: options only, then blind check with the stems.
  python3 factory/two_tests.py export <cert> <prefix> <workdir>  -> <workdir>/tt/<prefix>/TASK.md (give this path to the reviewer)
  python3 factory/two_tests.py score  <cert> <prefix> <workdir>
  With QUIZ=1, the quizzes of <cert> are tested; <prefix> is then the name of the folder, for example quiz-cism.
  <prefix> can also be @<file>.ids, a list of ids (one per line).
"""
import os, subprocess, sys
mode, cert, prefix, work = sys.argv[1:5]; d = f"{work}/tt/{os.path.basename(prefix).removesuffix('.ids').lstrip('@').rstrip('-')}"; R = "/home/user/Certidrill"; quiz = bool(os.environ.get("QUIZ")); lot = ("quiz-" if quiz else "") + cert
def run(*a, **e): return subprocess.run(["python3", *a], cwd=R, text=True, capture_output=True, env={**os.environ, **e}).stdout.strip()
if mode == "export":
    os.makedirs(d, exist_ok=True)
    print(run("factory/blind.py", "export", cert, "1", d, *([] if quiz else [prefix])).splitlines()[-1])
    print(run("factory/nostem.py", "export", d, "options", "200", *([cert] if quiz else [f"{cert}:{prefix}"]), **({"CERT_ROOT": f"{d}/keys/{lot}/mirror"} if quiz else {})))
    open(f"{d}/TASK.md", "w").write(f"""# Relecture d'un lot : deux travaux, dans cet ordre strict

N'ouvrez que les fichiers nommés ici : surtout pas un dossier `keys`, ni le dépôt, ni le web. Aucun autre agent.

**Travail 1, options seules.** Lisez `{d}/options.md` : des questions (N001 et suivantes) dont l'énoncé a été retiré. Pour chacune, devinez la bonne réponse par le sens et le ton des options, question par question, pas par script. Écrivez `{d}/options-guesses.json` : {{"N001": {{"letter": "A", "clue": "ce qui trahit la réponse, en quelques mots, ou vide si vous devinez au hasard"}}, ...}}, toutes les questions, par paires explicites numéro + lettre. Ne modifiez plus ce fichier ensuite.

**Travail 2, avec les énoncés**, seulement une fois le premier fichier écrit. Suivez `{work}/CONSIGNES.md` à la lettre. Fichier de questions : `{d}/{lot}/lot1.md` (les mêmes questions, dans un autre ordre). Pour chaque question, cherchez aussi la deuxième meilleure réponse : si un professionnel pouvait la défendre avec cet énoncé, signalez-le dans `ambiguous` avec la raison. Écrivez `{d}/{lot}/answers1.json`.

N'écrivez jamais vos réponses comme une suite de lettres sans numéros : les relecteurs précédents ont décalé leurs lettres ainsi. Toujours `numéro lettre`, par exemple `0001B 0002C`. Vérifiez que les deux JSON sont valides et complets. Compte rendu final : 4 lignes.
"""); print(f"{d}/TASK.md")
else:
    print(run("factory/nostem.py", "score", d, "options")); print("\n".join(x[:600] for x in run("factory/blind.py", "compare", cert, d).splitlines()))
