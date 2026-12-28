"""Queue of factory/batch-2027-queue.txt. Usage: batchq.py next <n> ["log line" ...]: removes and prints the next n tasks, appends the log lines to batch-2027-pipeline.md."""
import sys
R = "/home/user/Certidrill/factory/"
q = open(R + "batch-2027-queue.txt").read().split(); n = int(sys.argv[2])
print("LAUNCH:", " ".join(q[:n]), "| left:", len(q) - n)
open(R + "batch-2027-queue.txt", "w").write("".join(t + "\n" for t in q[n:]))
open(R + "batch-2027-pipeline.md", "a").write("".join(l + "\n" for l in sys.argv[3:]))
