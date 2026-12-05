import sys
R="/home/claude/afrikha/cd-main/factory/"
n=int(sys.argv[1]); q=[l.strip() for l in open(R+"qzqueue.txt") if l.strip()]
done=set(l.strip() for l in open(R+"qzlaunched.txt") if l.strip())
out=[g for g in q if g not in done][:n]
open(R+"qzlaunched.txt","a").write("".join(g+"\n" for g in out))
for g in out: print(g)
print("remaining", len([g for g in q if g not in done])-len(out), file=sys.stderr)
