import sys,os
Q='/home/claude/afrikha/certidrill/factory/gcpqueue.txt'; L='/home/claude/afrikha/certidrill/factory/gcplaunched.txt'
items=[l.strip() for l in open(Q) if l.strip()]; done=set(open(L).read().split()) if os.path.exists(L) else set()
todo=[i for i in items if i not in done]; n=int(sys.argv[1]); pick=todo[:n]
open(L,'a').write(''.join(p+'\n' for p in pick)); print(' '.join(pick)); print('remaining',len(todo)-len(pick),file=sys.stderr)
