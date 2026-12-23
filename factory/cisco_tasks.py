"""Cisco task generation (CCNA, CCST, CCNA Automation, CCNA Cybersecurity), modelled on gcp_tasks.py / gcp_fix.py. Usage:
  python3 factory/cisco_tasks.py write <cert>   -> C- and Q- tasks (make_tasks.py), adapted to BRIEF-CISCO + BRIEF-EN-ONLY
  python3 factory/cisco_tasks.py quiz <cert>    -> QZ- tasks
  python3 factory/cisco_tasks.py fix <cert>     -> FIX-<cert>-bank-<domain> and FIX-<cert>-course tasks
Prints the task ids."""
import os, sys, subprocess, json, yaml

ROOT = "/home/user/Certidrill"
TODAY = "2026-12-23"
mode, cert = sys.argv[1], sys.argv[2]
bp = yaml.safe_load(open(f"{ROOT}/content/{cert}/blueprint.yaml"))
en_only = bp["certification"].get("languages", ["en", "fr"]) == ["en"]
title = bp["certification"]["title"]
formats = [t for t, m in bp["blueprint"]["typeMix"].items() if t != "single" and (m or {}).get("max", 0) > 0]
BRIEFS = "`factory/BRIEF-CISCO.md`" + (" and `factory/BRIEF-EN-ONLY.md`" if en_only else "")
DOCS = ("the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com)"
        + ("" if cert == "ccna" else " and the additional sources of its section \"Other Cisco certifications\" (hosts accepted by `lib/vendors.ts`, cisco entry)"))
TYPES = ("Types: `single` (4 options), `multi` (\"Choose two.\"/\"Choose three.\", 5 options for two answers, 6 for three), "
         "`dragdrop` (matching) and `ordering`, all scored all or nothing: no per-element scoring NOTE.")


def write(name, text):
    open(f"{ROOT}/factory/tasks/{name}.md", "w", encoding="utf8").write(text)
    return name


# Relative weight of each exam topic inside its domain (Cisco publishes domain weights only): CLI-heavy
# configure/troubleshoot topics weigh more than describe topics. A topic's count is split equally among its
# lettered sub-topics. make_tasks.py splits per objective, which gives a four-sub-topic topic four times the
# questions of a one-objective topic: not suited to the CCNA outline.
TOPIC_WEIGHTS = {"ccna": {
    "1.1": 1.0, "1.2": 0.6, "1.3": 1.4, "1.4": 1.2, "1.5": 1.2, "1.6": 0.8, "1.7": 0.8,
    "2.1": 1.2, "2.2": 1.0, "2.3": 0.7, "2.4": 1.0, "2.5": 1.2,
    "3.1": 1.0, "3.2": 1.0, "3.3": 1.4, "3.4": 0.6,
    "4.1": 1.0, "4.2": 0.6, "4.3": 1.2, "4.4": 0.8, "4.5": 0.8, "4.6": 1.4, "4.7": 1.2,
    "5.1": 1.0, "5.2": 1.0, "5.3": 1.0, "5.4": 0.9, "5.5": 1.1, "5.6": 1.0,
}, "dcaci": {
    "1.1": 1.1, "1.2": 0.8, "1.3": 1.0, "1.4": 0.9, "1.5": 1.7, "1.6": 4.2,
    "2.1": 1.0, "2.2": 1.9, "4.1": 1.7, "5.2": 1.4,
}, "ensld": {
    "1.1": 0.9, "1.2": 0.8, "1.3": 0.8, "1.4": 1.0, "1.5": 1.5, "1.6": 1.0,
    "2.1": 1.0, "2.2": 1.2, "2.3": 1.3, "2.4": 0.7, "2.5": 0.8,
    "3.1": 1.0, "3.2": 1.4, "3.3": 1.0, "3.4": 0.7, "3.5": 0.9,
    "4.1": 0.7, "4.2": 1.3, "4.3": 1.0, "4.4": 0.9, "4.5": 1.1,
}, "sncf": {
    "1.1": 0.9, "1.2": 0.8, "1.3": 1.7, "1.4": 0.6,
    "2.1": 0.6, "2.2": 1.6, "2.3": 1.0, "2.4": 0.8, "2.5": 1.5, "2.6": 0.5,
    "3.1": 1.0, "3.2": 0.7, "3.3": 1.7, "3.4": 0.9, "3.5": 0.7,
}, "cbrfir": {
    "1.1": 1.0, "1.2": 1.0, "1.3": 0.9, "1.4": 1.1, "1.5": 1.3, "1.6": 1.9, "1.7": 0.9,
    "2.1": 1.0, "2.2": 1.1, "2.3": 2.2, "2.4": 1.2, "2.5": 1.1, "2.6": 1.4,
}, "cbrcor": {
    "1.3": 1.2, "1.4": 1.1, "1.5": 0.6, "1.6": 1.2, "1.7": 1.3, "1.9": 0.7,
    "2.2": 0.8, "2.5": 0.8, "2.10": 1.1, "2.14": 1.8, "2.16": 0.9, "2.18": 1.2, "2.20": 1.1, "2.23": 1.4, "2.24": 1.1, "2.25": 1.2,
    "3.1": 0.9, "3.2": 1.1, "3.3": 2.8, "3.4": 0.8, "3.6": 1.1, "3.10": 1.2,
    "4.2": 1.2, "4.3": 1.2, "4.4": 0.8, "4.7": 0.9, "4.12": 0.8, "4.13": 0.9,
}, "dcnauto": {
    "1.1": 1.1, "1.2": 1.1, "1.3": 0.7, "1.4": 1.2, "1.5": 0.9,
    "2.1": 0.9, "2.2": 1.2, "2.3": 1.8, "2.4": 1.8, "2.5": 1.2,
    "3.1": 1.2, "3.2": 0.9, "3.3": 1.7, "3.4": 0.8, "3.5": 1.0, "3.6": 1.1,
    "4.1": 0.6, "4.2": 0.9, "4.3": 1.0, "4.4": 1.2, "4.5": 0.9, "4.6": 1.1, "4.7": 1.3,
}, "dcai": {
    "1.1": 1.2, "1.2": 0.6, "1.3": 0.6, "1.4": 1.0, "1.5": 1.6, "1.6": 0.8,
    "2.1": 1.4, "2.2": 1.4, "2.3": 1.3, "2.4": 0.8, "2.5": 0.9,
    "3.1": 1.5, "3.2": 1.1, "3.3": 1.0,
    "4.1": 0.8, "4.2": 1.1, "4.3": 1.2, "4.4": 1.3,
}, "encc": {
    "1.1": 0.8, "1.2": 1.1, "1.3": 1.1, "2.1": 1.1, "2.2": 1.1, "2.3": 0.7, "2.4": 1.1,
    "3.1": 1.4, "3.2": 0.6, "3.3": 1.0, "4.1": 1.2, "4.2": 0.6, "4.3": 1.2,
    "5.1": 1.2, "5.2": 1.0, "5.3": 0.8, "5.4": 1.0,
}, "ssca": {
    "1.1": 1.5, "1.2": 1.6, "1.3": 3.6, "1.4": 1.8, "1.5": 0.9, "1.6": 1.3,
    "2.1": 0.7, "2.2": 0.9, "2.3": 1.4, "2.4": 1.1, "2.5": 1.0, "2.6": 1.9,
    "3.1": 0.9, "3.2": 1.0, "3.3": 0.8, "3.4": 1.0, "3.5": 0.7, "3.6": 2.8, "3.7": 4.75,
    "4.1": 1.0, "4.2": 1.3, "4.3": 1.1, "4.4": 0.9, "4.5": 1.9, "4.6": 3.8,
    "5.1": 1.1, "5.2": 1.0, "5.3": 0.9, "5.4": 1.0,
}, "enna": {
    "1.1": 1.2, "1.2": 1.2, "1.3": 0.9, "1.4": 0.7, "1.5": 1.1, "1.6": 0.8, "1.7": 1.1, "1.8": 1.0,
    "2.1": 1.1, "2.2": 0.8, "2.3": 2.4, "2.4": 0.9, "2.5": 0.6, "2.6": 1.1,
    "3.1": 1.3, "3.2": 1.5, "3.3": 0.8, "3.4": 1.3,
    "4.1": 2.0, "4.2": 1.1, "4.3": 0.7, "4.4": 0.7, "4.5": 0.8,
}, "sdsi": {
    "1.1": 3.3, "1.2": 3.8, "1.3": 3.0, "1.4": 1.5, "1.5": 2.7,
    "2.1": 3.3, "2.2": 2.8, "2.3": 1.9,
    "3.1": 1.9, "3.2": 1.5, "3.3": 1.5, "3.4": 2.2, "3.5": 1.9,
    "4.1": 0.9, "4.2": 2.8, "4.3": 1.3,
}, "dcit": {
    "1.1": 3.6, "1.2": 2.9, "1.3": 1.7, "1.4": 5.8,
    "2.1": 1.5, "2.2": 4.3, "2.3": 1.5, "2.4": 2.5, "2.5": 1.2,
    "3.1": 4.0, "3.2": 4.0,
    "4.1": 1.8, "4.2": 7.2,
    "5.1": 1.7, "5.2": 2.2, "5.3": 3.8, "5.4": 1.2, "5.5": 1.8, "5.6": 2.3,
}, "dcid": {
    "1.1": 3.6, "1.2": 3.6, "1.3": 5.2, "1.4": 5.6, "1.5": 1.7, "1.6": 2, "1.7": 3.2, "1.8": 1.9,
    "2.1": 3.0, "2.2": 2.8, "2.3": 2.6, "2.4": 1.5, "2.5": 1.1,
    "3.1": 1.4, "3.2": 1.5, "3.3": 2.7, "3.4": 1.4,
    "4.1": 5.7, "4.2": 3.8, "4.3": 1.1, "4.4": 1.4,
}, "wlcor": {
    "1.1": 0.8, "1.2": 1.7, "1.3": 1.0, "1.4": 0.9,
    "2.1": 0.7, "2.2": 1.1, "2.3": 1.5,
    "3.1": 1.2, "3.2": 0.9, "3.3": 1.0,
    "4.1": 0.9, "4.2": 0.9, "4.3": 0.8, "4.4": 0.9, "4.5": 1.8,
    "5.1": 1.0, "5.2": 1.2, "5.3": 0.8, "5.4": 1.0, "5.5": 1.0,
    "6.1": 1.0, "6.2": 0.9, "6.3": 1.3, "6.4": 0.7,
    "7.1": 1.0, "7.2": 1.0, "7.3": 1.2, "7.4": 0.8, "7.5": 0.8, "7.6": 1.0,
}, "wlsi": {
    "1.1": 1.2, "1.2": 3.7, "1.3": 1.1,
    "2.1": 1.2, "2.2": 1.0, "2.3": 0.8,
    "3.1": 1.0, "3.2": 0.7, "3.3": 1.0, "3.4": 1.2, "3.5": 1.1,
    "4.1": 3.1, "4.2": 3.9,
    "5.1": 3.7, "5.2": 1.2, "5.3": 1.3, "5.4": 1.3, "5.5": 1.5,
    "6.1": 1.1, "6.2": 3.3, "6.3": 1.3, "6.4": 1.3,
    "7.1": 1.1, "7.2": 1.9, "7.3": 1.5, "7.4": 3.5,
    "8.1": 1.2, "8.2": 1.0, "8.3": 0.8,
}, "clcor": {
    "1.1": 2.0, "1.2": 0.5, "1.3": 0.4, "1.4": 1.1, "1.5": 1.0,
    "2.1": 1.1, "2.2": 1.4, "2.3": 0.5,
    "3.1": 0.6, "3.2": 0.5, "3.3": 2.9, "3.4": 0.5, "3.5": 0.7, "3.6": 1.0, "3.7": 0.8,
    "4.1": 1.5, "4.2": 1.1, "4.3": 0.4,
    "5.1": 0.5, "5.2": 0.7, "5.3": 0.6, "5.4": 3.6, "5.5": 0.8, "5.6": 0.8, "5.7": 1.0, "5.8": 1.0, "5.9": 0.5, "5.10": 0.5,
    "6.1": 1.6, "6.2": 0.8, "6.3": 0.7, "6.4": 0.9,
}, "clhct": {
    "1.1": 1.1, "1.2": 1.2, "1.3": 0.8, "1.4": 2.7, "1.5": 1.0, "1.6": 1.2,
    "2.1": 2.8, "2.2": 2.2,
    "3.1": 1.4, "3.2": 6.4, "3.3": 1.2, "3.4": 0.8, "3.5": 1.2,
    "4.1": 2.9, "4.2": 0.9, "4.3": 1.2,
    "5.1": 1.8, "5.2": 1.2,
    "6.1": 4.7, "6.2": 3.3, "6.3": 2.0,
    "7.1": 1.7, "7.2": 1.3, "7.3": 6.0,
}, "spri": {
    "1.1": 0.4, "1.2": 0.6, "1.3": 0.65, "1.4": 0.35, "1.5": 2.45, "1.6": 0.85, "1.7": 1.7,
    "2.1": 0.7, "2.2": 1.25, "2.3": 1.2, "2.4": 0.85,
    "3.1": 0.4, "3.2": 2.1, "3.3": 0.7, "3.4": 0.8,
    "4.1": 1.1, "4.2": 0.95, "4.3": 1.05, "4.4": 0.9,
}, "spcor": {
    "1.1": 1.0, "1.2": 0.7, "1.3": 0.7, "1.4": 1.1, "1.5": 1.5, "1.6": 0.8, "1.7": 1.2,
    "2.1": 1.2, "2.2": 1.1, "2.3": 0.4, "2.4": 2.2, "2.5": 0.8, "2.6": 1.0, "2.7": 0.5, "2.8": 0.8,
    "3.1": 1.0, "3.2": 0.6, "3.3": 1.4,
    "4.1": 1.1, "4.2": 1.4, "4.3": 0.8, "4.4": 0.8, "4.5": 0.9,
    "5.1": 0.8, "5.2": 1.0, "5.3": 0.8, "5.4": 0.9, "5.5": 0.8, "5.6": 0.7, "5.7": 1.5, "5.8": 1.1, "5.9": 1.5, "5.10": 0.9,
}, "aitech": {
    "1.1": 1.9, "1.2": 2.0, "1.3": 1.9, "1.4": 1.9, "1.5": 2.3,
    "2.1": 1.1, "2.2": 1.9, "2.3": 1.1, "2.4": 1.9,
    "3.1": 2.6, "3.2": 2.2, "3.3": 2.4, "3.4": 2.8,
    "4.1": 1.6, "4.2": 2.0, "4.3": 1.8, "4.4": 1.6,
    "5.1": 2.6, "5.2": 2.2, "5.3": 2.4, "5.4": 2.5, "5.5": 2.3,
    "6.1": 1.0, "6.2": 2.8, "6.3": 1.2, "6.4": 1.1, "6.5": 0.9,
}, "wlsd": {
    "1.1": 4.5, "1.2": 1.2, "1.3": 1.1, "1.4": 1.3, "1.5": 1.2, "1.6": 1.1, "1.7": 1.6,
    "2.1": 3.0, "2.2": 1.2, "2.3": 3.1, "2.4": 2.9, "2.5": 1.6, "2.6": 2.2,
    "3.1": 1.7, "3.2": 1.7, "3.3": 1.4, "3.4": 1.2,
    "4.1": 3.8, "4.2": 2.2,
}}
# Share of each lettered sub-topic inside its topic, when they must not be equal (default 1.0).
OBJECTIVE_WEIGHT = {"wlsd": {"1.1.1": 1.0, "1.1.2": 0.8, "1.1.3": 1.1, "1.1.4": 0.8, "1.1.5": 0.8, "1.7.1": 0.5, "1.7.2": 1.1, "2.1.1": 1.1, "2.1.2": 1.0, "2.1.3": 0.9, "2.3.1": 1.2, "2.3.2": 1.1, "2.3.3": 0.8, "2.4.1": 0.8, "2.4.2": 1.1, "2.4.3": 1.0, "2.6.1": 0.9, "2.6.2": 0.7, "2.6.3": 0.6, "3.1.1": 0.9, "3.1.2": 0.8, "3.3.1": 0.7, "3.3.2": 0.7, "4.1.1": 0.8, "4.1.2": 1.4, "4.1.3": 1.6, "4.2.1": 0.8, "4.2.2": 1.1, "4.2.3": 0.3}, "aitech": {"1.1.1": 1.0, "1.1.2": 0.9, "1.2.1": 1.0, "1.2.2": 1.0, "1.3.1": 1.0, "1.3.2": 0.9, "1.4.1": 0.7, "1.4.2": 1.2, "1.5.1": 1.2, "1.5.2": 1.1, "2.2.1": 1.2, "2.2.2": 0.7, "2.4.1": 0.9, "2.4.2": 1.0, "3.1.1": 1.0, "3.1.2": 0.9, "3.1.3": 0.7, "3.2.1": 1.1, "3.2.2": 1.1, "3.3.1": 1.5, "3.3.2": 0.9, "3.4.1": 0.9, "3.4.2": 1.1, "3.4.3": 0.8, "4.2.1": 1.1, "4.2.2": 0.9, "4.3.1": 0.8, "4.3.2": 1.0, "4.4.1": 0.9, "4.4.2": 0.7, "5.1.1": 0.9, "5.1.2": 1.0, "5.1.3": 0.7, "5.2.1": 1.2, "5.2.2": 1.0, "5.3.1": 1.2, "5.3.2": 1.2, "5.4.1": 1.4, "5.4.2": 1.1, "5.5.1": 0.9, "5.5.2": 0.8, "5.5.3": 0.6, "6.2.1": 1.0, "6.2.2": 0.8, "6.2.3": 1.0}, "spcor": {"1.1.1": 1.6, "1.1.2": 0.8, "1.1.3": 0.9, "1.1.4": 0.7, "1.2.1": 0.6, "1.2.2": 0.9, "1.2.3": 1.5, "1.4.1": 1.4, "1.4.2": 1.3, "1.4.3": 1.1, "1.4.4": 0.8, "1.4.5": 0.4, "1.5.1": 1.3, "1.5.2": 1.2, "1.5.3": 0.5, "1.5.4": 1.0, "1.5.5": 0.7, "1.5.6": 1.3, "1.6.1": 0.5, "1.6.2": 1.3, "1.6.3": 1.0, "1.6.4": 1.2, "1.7.1": 1.1, "1.7.2": 0.9, "1.7.3": 1.1, "1.7.4": 0.9, "2.1.1": 1.1, "2.1.2": 1.1, "2.1.3": 0.9, "2.1.4": 0.9, "2.2.1": 1.1, "2.2.2": 1.0, "2.2.3": 1.2, "2.2.4": 0.7, "2.4.1": 1.1, "2.4.2": 1.0, "2.4.3": 0.9, "2.4.4": 1.4, "2.4.5": 1.1, "2.4.6": 0.9, "2.4.7": 0.8, "2.4.8": 0.8, "2.5.1": 1.3, "2.5.2": 0.7, "2.7.1": 1.1, "2.7.2": 0.8, "2.7.3": 1.1, "2.8.1": 1.1, "2.8.2": 0.8, "2.8.3": 1.1, "2.8.4": 1.0, "3.1.1": 0.9, "3.1.2": 0.7, "3.1.3": 1.3, "3.1.4": 1.1, "3.1.5": 1.0, "3.2.1": 0.7, "3.2.2": 1.2, "3.2.3": 1.1, "3.3.1": 1.2, "3.3.2": 0.9, "3.3.3": 1.2, "3.3.4": 0.9, "3.3.5": 0.8, "3.3.6": 0.8, "3.3.7": 1.2, "4.1.1": 1.4, "4.1.2": 1.0, "4.1.3": 0.7, "4.1.4": 0.9, "4.2.1": 1.3, "4.2.2": 0.9, "4.2.3": 0.9, "4.2.4": 0.9, "4.3.1": 1.3, "4.3.2": 0.7, "4.4.1": 1.3, "4.4.2": 0.7, "4.5.1": 0.9, "4.5.2": 1.1}, "spri": {"1.2.1": 1.1, "1.2.2": 0.9, "1.3.1": 1.1, "1.3.2": 0.9, "1.5.1": 1.4, "1.5.2": 1.0, "1.5.3": 0.8, "1.5.4": 1.0, "1.5.5": 1.2, "1.5.6": 0.7, "1.5.7": 0.7, "1.5.8": 0.7, "1.5.9": 1.2, "1.5.10": 1.1, "1.6.1": 0.6, "1.6.2": 0.6, "1.6.3": 1.4, "1.6.4": 1.1, "1.6.5": 1.3, "1.7.1": 1.0, "1.7.2": 0.9, "1.7.3": 0.8, "1.7.4": 0.8, "1.7.5": 1.2, "1.7.6": 1.3, "1.7.7": 1.0, "2.1.1": 1.1, "2.1.2": 1.2, "2.1.3": 0.7, "2.2.1": 0.7, "2.2.2": 0.7, "2.2.3": 1.5, "2.2.4": 0.9, "2.2.5": 1.0, "2.2.6": 1.2, "2.3.1": 1.5, "2.3.2": 0.8, "2.3.3": 0.9, "2.3.4": 0.8, "2.4.1": 1.2, "2.4.2": 0.8, "3.2.1": 1.2, "3.2.2": 1.3, "3.2.3": 0.9, "3.2.4": 0.9, "3.2.5": 0.7, "3.2.6": 0.6, "3.2.7": 1.2, "3.2.8": 0.7, "3.2.9": 1.3, "3.2.10": 1.2, "3.4.1": 1.1, "3.4.2": 0.9, "4.1.1": 1.2, "4.1.2": 1.1, "4.1.3": 0.9, "4.1.4": 0.6, "4.1.5": 1.2, "4.2.1": 1.1, "4.2.2": 0.8, "4.2.3": 1.1, "4.2.4": 1.0, "4.3.1": 1.2, "4.3.2": 1.4, "4.3.3": 1.0, "4.3.4": 0.7, "4.3.5": 0.7, "4.4.1": 1.0, "4.4.2": 0.9, "4.4.3": 0.9, "4.4.4": 1.2}, "clhct": {"1.4.1": 1.4, "1.4.2": 1.3, "1.6.1": 0.5, "1.6.2": 0.7, "2.1.1": 1.1, "2.1.2": 0.9, "2.1.3": 0.8, "2.2.1": 1.2, "2.2.2": 1.0, "3.2.1": 0.8, "3.2.2": 0.8, "3.2.3": 0.8, "3.2.4": 0.9, "3.2.5": 1.1, "3.2.6": 1.1, "3.2.7": 0.9, "4.1.1": 1.0, "4.1.2": 1.1, "4.1.3": 0.8, "5.1.1": 0.7, "5.1.2": 1.1, "6.1.1": 1.2, "6.1.2": 0.9, "6.1.3": 1.3, "6.1.4": 1.3, "6.2.1": 0.6, "6.2.2": 1.0, "6.2.3": 0.6, "6.2.4": 0.6, "6.2.5": 0.5, "7.1.1": 0.6, "7.1.2": 0.6, "7.1.3": 0.5, "7.3.1": 1.4, "7.3.2": 1.1, "7.3.3": 1.2, "7.3.4": 1.3, "7.3.5": 1.0}, "clcor": {"1.1.1": 0.9, "1.1.2": 0.8, "1.1.3": 1.2, "1.1.4": 1.0, "1.1.5": 1.1, "1.1.6": 0.8, "1.1.7": 1.0, "1.1.8": 1.3, "1.1.9": 0.9, "1.4.1": 1.0, "1.4.2": 1.2, "1.4.3": 0.8, "1.4.4": 0.9, "1.4.5": 1.1, "1.5.1": 1.3, "1.5.2": 0.8, "1.5.3": 0.9, "1.5.4": 1.1, "1.5.5": 0.9, "2.1.1": 1.0, "2.1.2": 0.9, "2.1.3": 0.9, "2.1.4": 1.1, "2.1.5": 1.1, "2.2.1": 1.2, "2.2.2": 1.2, "2.2.3": 0.8, "2.2.4": 0.8, "3.3.1": 1.2, "3.3.2": 1.4, "3.3.3": 0.9, "3.3.4": 0.7, "3.3.5": 1.4, "3.3.6": 0.7, "3.3.7": 0.7, "3.5.1": 0.9, "3.5.2": 0.9, "3.5.3": 1.2, "3.6.1": 0.9, "3.6.2": 1.0, "3.6.3": 1.1, "3.7.1": 1.2, "3.7.2": 0.8, "4.1.1": 0.8, "4.1.2": 1.1, "4.1.3": 0.8, "4.1.4": 1.4, "4.1.5": 0.9, "4.2.1": 1.3, "4.2.2": 1.0, "4.2.3": 0.9, "4.2.4": 0.8, "5.4.1": 0.9, "5.4.2": 1.0, "5.4.3": 0.9, "5.4.4": 0.9, "5.4.5": 1.3, "5.4.6": 1.0, "5.4.7": 1.0, "5.7.1": 0.8, "5.7.2": 1.1, "5.7.3": 1.1, "5.8.1": 1.1, "5.8.2": 0.9, "5.8.3": 1.0, "6.1.1": 1.3, "6.1.2": 1.1, "6.1.3": 0.6}, "wlsi": {"1.2.1": 1.0, "1.2.2": 1.1, "1.2.3": 1.0, "1.2.4": 0.6, "4.1.1": 1.5, "4.1.2": 1.6, "4.2.1": 0.8, "4.2.2": 0.7, "4.2.3": 0.8, "4.2.4": 0.8, "4.2.5": 0.8, "5.1.1": 0.8, "5.1.2": 0.6, "5.1.3": 0.5, "5.1.4": 0.8, "5.1.5": 1.0, "6.2.1": 1.1, "6.2.2": 0.8, "6.2.3": 0.8, "6.2.4": 0.6, "7.2.1": 1.0, "7.2.2": 0.9, "7.3.1": 0.9, "7.3.2": 0.6, "7.4.1": 1.5, "7.4.2": 1.0, "7.4.3": 1.0}, "wlcor": {"1.2.1": 1.1, "1.2.2": 1.2, "1.2.3": 0.6, "1.2.4": 1.1, "2.1.1": 1.1, "2.1.2": 1, "2.1.3": 0.9, "2.2.1": 1, "2.2.2": 0.9, "2.2.3": 1.1, "2.3.1": 0.8, "2.3.2": 1.1, "2.3.3": 1.2, "2.3.4": 0.6, "2.3.5": 1.3, "3.1.1": 1, "3.1.2": 1, "3.1.3": 0.9, "3.1.4": 1.1, "3.3.1": 0.8, "3.3.2": 1.3, "3.3.3": 0.9, "4.5.1": 1.4, "4.5.2": 1.3, "4.5.3": 0.8, "4.5.4": 1.2, "4.5.5": 0.6, "4.5.6": 0.7}, "dcit": {"1.1.1": 1, "1.1.2": 1, "1.1.3": 0.8, "1.1.4": 0.8, "1.2.1": 0.8, "1.2.2": 0.8, "1.2.3": 1.3, "1.4.1": 0.8, "1.4.2": 1.1, "1.4.3": 0.8, "1.4.4": 1.1, "1.4.5": 1, "1.4.6": 1, "2.2.1": 1, "2.2.2": 1.2, "2.2.3": 1.2, "2.2.4": 0.9, "2.4.1": 0.7, "2.4.2": 0.6, "2.4.3": 0.6, "2.4.4": 0.6, "3.1.1": 1, "3.1.2": 1.2, "3.1.3": 1, "3.1.4": 0.8, "3.2.1": 0.8, "3.2.2": 1.4, "3.2.3": 0.9, "3.2.4": 0.9, "4.1.1": 1, "4.1.2": 0.8, "4.2.1": 0.9, "4.2.2": 1.2, "4.2.3": 0.8, "4.2.4": 1, "4.2.5": 1.2, "4.2.6": 1.1, "4.2.7": 1, "5.2.1": 1.1, "5.2.2": 1.1, "5.3.1": 0.6, "5.3.2": 1.1, "5.3.3": 1.2, "5.3.4": 0.9, "5.5.1": 0.9, "5.5.2": 0.9, "5.6.1": 0.7, "5.6.2": 0.8, "5.6.3": 0.8}, "dcid": {"1.1.1": 0.5, "1.1.2": 0.8, "1.1.3": 0.8, "1.1.4": 1, "1.1.5": 0.5, "1.2.1": 1.1, "1.2.2": 0.9, "1.2.3": 0.8, "1.2.4": 0.8, "1.3.1": 1, "1.3.2": 0.9, "1.3.3": 0.8, "1.3.4": 0.9, "1.3.5": 1.6, "1.4.1": 0.9, "1.4.2": 1.3, "1.4.3": 1, "1.4.4": 1.2, "1.4.5": 1.2, "1.7.1": 0.9, "1.7.2": 1.5, "1.7.3": 0.8, "2.1.1": 1, "2.1.2": 0.9, "2.1.3": 1.1, "2.2.1": 0.7, "2.2.2": 1, "2.2.3": 1.1, "2.3.1": 1, "2.3.2": 0.8, "2.3.3": 0.8, "3.2.1": 0.8, "3.2.2": 0.7, "3.3.1": 0.9, "3.3.2": 0.9, "3.3.3": 0.9, "4.1.1": 1, "4.1.2": 1.1, "4.1.3": 1, "4.1.4": 0.9, "4.1.5": 0.8, "4.1.6": 0.9, "4.2.1": 1.1, "4.2.2": 0.9, "4.2.3": 0.8, "4.2.4": 1}, "sdsi": {"1.1.2": 1.2, "1.1.3": 1.1, "1.2.3": 0.9, "1.2.4": 0.9, "1.3.1": 1.1, "1.3.2": 1.1, "1.3.3": 0.8, "1.5.1": 1.1, "1.5.2": 0.7, "1.5.3": 0.9, "2.1.1": 1.2, "2.1.2": 1.1, "2.2.2": 1.1, "2.2.3": 0.7, "2.3.1": 1.1, "2.3.2": 0.8, "3.1.1": 0.9, "3.4.1": 0.7, "3.4.2": 0.8, "3.4.3": 0.7, "3.5.2": 0.9, "4.2.1": 0.9, "4.2.2": 0.8, "4.2.3": 1.1}, "enna": {"2.3.1": 1.2, "2.3.2": 0.9, "2.3.3": 0.7, "2.3.4": 1.2, "2.6.1": 0.9, "2.6.2": 1.1, "3.1.1": 1.2, "3.1.2": 0.8, "3.2.1": 1.1, "3.2.2": 1.1, "3.2.3": 0.8, "3.4.1": 0.8, "3.4.2": 0.8, "3.4.3": 1.4, "4.1.1": 1.1, "4.1.3": 0.9}, "ssca": {"1.3.2": 1.1, "1.3.3": 0.7, "1.3.4": 0.8, "1.4.1": 0.8, "1.4.2": 0.4, "1.4.3": 0.6, "2.6.1": 0.9, "3.6.1": 1.5, "3.6.2": 1.3, "3.7.1": 0.8, "3.7.2": 1.1, "3.7.3": 0.8, "3.7.4": 0.9, "3.7.5": 1.15, "4.5.1": 1.2, "4.5.2": 0.7, "4.6.1": 1.1, "4.6.2": 0.7, "4.6.3": 0.7, "4.6.4": 1.3}, "encc": {"3.1.1": 1.2, "3.1.3": 0.9, "3.1.4": 0.9, "3.3.1": 1.3, "3.3.2": 0.9, "3.3.3": 0.8, "4.1.1": 1.2, "4.1.2": 0.8, "5.1.1": 1.1, "5.1.3": 0.9, "5.3.1": 1.1, "5.3.2": 0.9}, "dcai": {"3.1.1": 1.5, "3.1.3": 1.1, "3.1.4": 0.9}, "dcaci": {"1.6.1": 0.6, "1.6.2": 0.5, "1.6.3": 0.8, "1.6.4": 1.1, "1.6.5": 1.2, "1.6.6": 1.7, "1.6.7": 1.1}, "sncf": {"1.3.1": 0.7, "1.3.2": 1.5, "1.3.3": 0.8, "1.3.4": 0.8, "1.3.5": 1.2, "2.2.1": 1.6, "2.2.2": 0.8, "2.2.3": 0.9, "2.2.4": 0.7, "2.5.2": 1.2, "2.5.3": 0.9, "2.5.4": 1.1, "2.5.5": 0.8}}.get(cert, {})
# Other certifications: equal weight per topic unless set here.
TOPIC_WEIGHT = TOPIC_WEIGHTS.get(cert, {})
# Pipeline file of each wave (default: wave 2).
WAVE = {"encor": "cisco3", "enarsi": "cisco4", "scor": "cisco4", "sise": "cisco5", "dccor": "cisco5", "ensdwi": "cisco6", "autocor": "cisco6", "enauto": "cisco7", "dcaci": "cisco7", "sncf": "cisco8", "ensld": "cisco8", "cbrcor": "cisco9", "cbrfir": "cisco9", "dcnauto": "cisco10", "dcai": "cisco10", "ssca": "cisco11", "encc": "cisco11", "enna": "cisco12", "sdsi": "cisco12", "dcit": "cisco13", "dcid": "cisco13", "wlcor": "cisco14", "wlsi": "cisco14", "clcor": "cisco15", "clhct": "cisco15", "spri": "cisco16", "spcor": "cisco16", "aitech": "cisco17", "wlsd": "cisco17"}
NETWORK = cert in ("ccna", "ccst-net", "encor", "enarsi", "sise", "ensdwi", "encc")
# Data center: NX-OS (Nexus 9000) is the CLI of the exam, not IOS XE.
NXOS = cert in ("dccor", "dcnauto")
# ACI: the fabric is configured on the APIC (GUI, REST API), not on the switches.
ACI = cert in ("dcaci",)
# Design exam: choices from requirements, no configuration syntax.
DESIGN = cert in ("ensld",)
# Firewall: Threat Defense is configured in the Management Center GUI, its CLI only shows and troubleshoots.
FIREWALL = cert in ("sncf",)
# Security operations, forensics and incident response: analysis of evidence, defensive content only.
CYBER = cert in ("cbrcor", "cbrfir")
DEFENSIVE = "**Defensive content only** (see the profile): recognize, investigate, preserve, contain, harden, automate, report. No working malicious code or complete payload, no method to attack, evade detection or destroy evidence, no way to exploit a named vulnerability, no real sample or live malicious address; invented hosts, users and hashes, documentation address ranges, `example.com` / `.net` / `.org`."

# Points proper to one certification, added to its C-, Q- and QZ- tasks.
EXTRA = {"dcnauto": (
    "Read `factory/reports/A-dcnauto.md` (facts checked, pages that contradict themselves, sources) and the names and versions of `factory/reports/R-cisco-20.md` first. "
    "AUTOCOR, ENAUTO, DCCOR and DCACI already teach some of these subjects on other platforms (grep `content/{autocor,enauto,dccor,dcaci}/`): stay on NX-OS, Nexus Dashboard and ACI, and do not copy their text or their questions. "
    "Run every Python script, Jinja2 template and shell command that can run without a device, in your scratch folder, and paste the real output; check playbooks and HCL against the module or resource page. "
    "The Terraform Registry only renders with JavaScript: read it with the pre-installed Chromium (Playwright), or read the provider documentation on github.com/CiscoDevNet. If a site refuses access, don't work around it: use another accepted source and note it."
), "dcai": (
    "Read `factory/reports/A-dcai.md` first (facts checked, pages that disagree, points for the writers) and the names and versions of `factory/reports/R-cisco-21.md`. "
    "DCCOR already teaches the basics of AI networking, UCS and Intersight (grep `RoCE`, `Intersight` in `content/dccor/`): go further, and do not copy its text or its questions. "
    "Recompute every throughput, capacity, power and PUE figure with a short script (bits and bytes, decimal and binary units), and give in the stem or exhibit every figure that decides. "
    "The Intersight Help Center only renders with JavaScript, in the shadow DOM: read it with the pre-installed Chromium (Playwright). If a site refuses access, don't work around it: use another accepted source and note it."
), "encc": (
    "Read `factory/reports/A-encc.md` first (facts checked, doubts, points for the writers) and the names and versions of `factory/reports/R-cisco-23.md`. "
    "ENSDWI teaches SD-WAN, ENCOR and ENARSI teach BGP, OSPF and IPsec, ENSLD the private connections to the cloud (grep `content/{ensdwi,encor,enarsi,ensld}/`): stay on the connection to a cloud, a SaaS or a secure internet gateway, and do not copy their text or their questions. "
    "Take the tunnel parameters, limits and behavior of the cloud side from the provider's page, the IOS XE syntax from the 17.x guides, with strong algorithms only (no 3DES, MD5 or DH group 2). Give in the stem or exhibit every provider value that decides. "
    "A configuration that spans the two ends must agree on both (addresses, ASN, keys, proposals). If a site refuses access, don't work around it: use another accepted source and note it."
), "ssca": (
    "Read `factory/reports/A-ssca.md` first (facts checked, doubts, which chapter owns a shared subject) and the names and versions of `factory/reports/R-cisco-22.md` (quotes marked [WF] or [WS]: check them on the page). "
    "SCOR and SISE teach the basics of cloud security, SSE, Duo, certificates and posture (grep `content/{scor,sise}/`): go to the configuration of each function, and do not copy their text or their questions. "
    "Secure Access, Duo, Secure Workload, XDR and Splunk are configured in a GUI: describe the steps in prose with option names in bold, without depending on a menu path, a licence name or a product version; show settings, rules, logs and reports as small tables with documented fields only. "
    "Defensive content only: no working phishing or exploit material. If a site refuses access, don't work around it: use another accepted source and note it."
), "enna": (
    "Read `factory/reports/A-enna.md` first (facts checked, doubts, which chapter owns a shared subject) and the names, versions and retired items of `factory/reports/R-cisco-24.md`. "
    "ENCOR, ENSDWI and ENAUTO teach IP SLA, NetFlow, SD-WAN monitoring and platform APIs (grep `content/{encor,ensdwi,enauto}/`): stay on network assurance, and do not copy their text or their questions. "
    "ThousandEyes and the other platforms are configured in a GUI: describe the steps in prose with option names in bold, without depending on a menu path, a price, a licence or a unit consumption; show test results, path visualizations, waterfalls, alert rules and dashboards as small tables with documented fields only, and IOS XE commands in ```` ```text ```` blocks with the device prompt where a topic needs them. "
    "A diagnosis must follow from the data shown: every metric that decides is in the stem or exhibit, and the figures agree with each other (loss, latency, jitter, phases of a waterfall, number of agents and rounds). "
    "Never write that a ThousandEyes test supports digest authentication or that ThousandEyes raises an alert on syslog. If a site refuses access, don't work around it: use another accepted source and note it."
), "sdsi": (
    "Read `factory/reports/A-sdsi.md` first (facts checked, doubts, which chapter owns a shared subject) and the names, versions, standards and retired products of `factory/reports/R-cisco-25.md` (quotes marked [WF] or [WS]: check them on the page). "
    "SCOR, SISE, SNCF, SSCA and CBRCOR teach how the functions work and how to configure them, ENSLD how to design a network (grep `content/{scor,sise,sncf,ssca,cbrcor,ensld}/`): stay on the choice, the change and the next step in a design, and do not copy their text or their questions. "
    "A stem states the business and technical requirements; the right answer meets all of them, and each wrong one fails a requirement that the stem states, not a preference. Technologies first: name a Cisco product only as the means that meets a need, without a version, a licence or a price. "
    "Compliance: which text applies to which situation, never a date, an article number or a fine. "
    "Defensive content only: no working exploit, prompt injection or phishing material. If a site refuses access, don't work around it: use another accepted source and note it."
), "dcit": (
    "Read `factory/reports/A-dcit.md` first (facts checked, doubts, which chapter owns a shared subject) and the names, versions, retired products and guide list of `factory/reports/R-cisco-26.md` (quotes marked [WF] or [WS]: check them on the page). "
    "DCCOR, DCACI, DCNAUTO and DCAI teach how the functions work and how to configure them (grep `content/{dccor,dcaci,dcnauto,dcai}/`): start from a symptom, and do not copy their text or their questions. "
    "The evidence decides: a line of the output, fault, log, configuration or API answer proves the right cause and excludes each wrong one, and every value of an exhibit agrees with the others. Field names, states, messages and error codes are the ones that the documentation prints: if no page shows an output, describe the finding in prose. "
    "NX-OS, MDS and APIC show commands in ```` ```text ```` blocks with the device prompt (`N9K-1#`, `MDS-1#`, `Leaf101#`); APIC, UCS Manager, Intersight and Nexus Dashboard are described in prose with option names in bold, without a menu path that decides. "
    "UCS: use the UCS Manager words of the exam topics and give the Intersight Managed Mode equivalent; a question says which mode the domain uses when the answer depends on it. Hardware pairs come with the deciding compatibility fact in the stem. No FCoE, no FEX. If a site refuses access, don't work around it: use another accepted source and note it."
), "dcid": (
    "Read `factory/reports/A-dcid.md` first (facts checked, doubts, which chapter owns a shared subject) and the names, versions, retired products and guide list of `factory/reports/R-cisco-27.md` (quotes marked [WF] or [WS]: check them on the page). "
    "DCCOR, DCACI and DCNAUTO teach how the functions work and how to configure them, DCAI teaches AI infrastructure, ENSLD campus and WAN design (grep `content/{dccor,dcaci,dcnauto,dcai,ensld}/`): stay on the choice, the sizing and its reason, and do not copy their text or their questions. "
    "A stem states the requirements; the right answer meets all of them, and each wrong one fails a requirement that the stem states, not a preference. A calculation has every figure in the stem or exhibit and one possible reading; redo it before you save. Models, port counts and speeds are given when they decide, never to be remembered. "
    "UCS: use the UCS Manager and UCS Central words of the exam topics (service profile, templates, global and local policies) and give the Intersight equivalent; never propose UCS 6400 fabric interconnects, B-Series, HyperFlex or FCIP for a new design. No vendor performance claim as a fact. If a site refuses access, don't work around it: use another accepted source and note it."
), "wlcor": (
    "Read `factory/reports/A-wlcor.md` first (facts checked, doubts, which chapter owns a shared subject) and the names, versions, retired products and guide list of `factory/reports/R-cisco-28.md` (quotes marked [WF], [WS] or [TOC]: check them on the page). "
    "CCNA teaches the basics of Wi-Fi, SISE teaches 802.1X and the guest portals of ISE, ENCOR and ENAUTO teach Python, NETCONF and platform APIs (grep `content/{ccna,sise,encor,enauto}/`): stay on the wireless side, and do not copy their text or their questions. "
    "Name the platform in each question: a Catalyst 9800 with IOS XE (17.18 syntax, in ```` ```text ```` blocks with the prompt `WLC-1#`) or the Meraki dashboard (prose, option names in bold, without a menu path that decides). "
    "RF calculations: every value is in the stem or exhibit, one possible reading, recomputed with a short script. A regulatory limit always comes with its country, band and class of access point. "
    "The model of a controller or access point, a recommended release, a licence or a price never decides. No AireOS, no Prime Infrastructure, no embedded controller on access points. Never ask which feature is called AI Analytics or AI Operations. If a site refuses access, don't work around it: use another accepted source and note it."
), "wlsi": (
    "Read `factory/reports/A-wlsi.md` first (facts checked, doubts, which chapter owns a shared subject) and the names, versions, retired products and guide list of `factory/reports/R-cisco-29.md` (quotes marked [WF], [WS], [LM] or [TOC]: check them on the page). "
    "WLCOR, written in the same wave, is the core exam (see `content/wlcor/course/course.yaml` and its plan for what it owns); SISE teaches ISE, ENCOR teaches QoS, multicast and CoPP on switches (grep `content/{wlcor,sise,encor}/`): go to the implementation on a wireless network, and do not copy their text or their questions. "
    "The controller is a Catalyst 9800 with IOS XE (17.18 syntax, in ```` ```text ```` blocks with the prompt `WLC-1#`). Many support notes and most pages of Cisco's learning matrix are AireOS: take the principle, never the command or the screen. ISE, Catalyst Center, CMX and Cisco Spaces are described in prose with option names in bold, without a menu path that decides. "
    "A question says the switching mode, the authentication mode and the platform when the answer depends on them, and gives the mapping table when a QoS value decides. Presence, captive portals and social sign-in are taught on Cisco Spaces, never on CMX. No licence tier, no pair of releases, no 9800 CoPP command that no Cisco page gives. If a site refuses access, don't work around it: use another accepted source and note it."
), "clcor": (
    "Read `factory/reports/A-clcor.md` first (facts checked, doubts, which chapter owns a shared subject) and the names, versions, retired products and guide list of `factory/reports/R-cisco-30.md` (quotes marked [WS], [LM], [TOC] or [S]: check them on the page). "
    "The reader has the CCNA level in networking and has never seen telephony: a term of telephony is defined where it first appears (chapter 11 owns the general vocabulary). CCNA teaches DHCP, DNS, NTP and voice VLANs, ENCOR teaches QoS, CCNA Automation REST and webhooks (grep `content/{ccna,encor,ccna-auto}/`): stay on what collaboration adds, and do not copy their text or their questions. "
    "Each question names its world: on premises (Cisco Unified Communications Manager 15, written Unified CM; Unity Connection 15; IOS XE gateway or CUBE) or cloud (Webex Calling, Control Hub). Administration pages are described in prose with option names in bold, without a menu path that decides; IOS XE extracts, SIP messages and SDP go in ```` ```text ```` blocks, with example.com names, documentation addresses and fictitious numbers (for example +1 555 0100 to 0199). "
    "A question on digit analysis lists every pattern, its partition and the CSS that decide, with one possible reading. A rule on ties between partitions, on two objects that Cisco doesn't document, or on an old design guide needs a page that opens today; otherwise leave it out. A calculation of bandwidth, erlangs or cluster size has every figure in the stem or exhibit; redo it with a short script. "
    "No SRST, Skinny, Jabber or H.323; MGCP in one sentence at most. No Webex limit, licence, price, phone model, sizing figure to remember, or date of the client authentication change in certificates. Toll fraud on Webex Calling is outgoing permissions, digit patterns and authorization codes, not spam indication. If a site refuses access, don't work around it: use another accepted source and note it. "
), "clhct": (
    "Read `factory/reports/A-clhct.md` first (facts checked, doubts, which chapter owns a shared subject) and the names, versions, retired products and guide list of `factory/reports/R-cisco-31.md` (quotes marked [WS], [LM] or [TOC]: check them on the page). "
    "CLCOR, written in the same wave, is the core exam (see `content/clcor/course/course.yaml` and its chapters 41 to 43 and 51 to 58 for what it owns); CCNA Automation teaches REST and webhooks, SSCA teaches SAML and SCIM (grep `content/{clcor,ccna-auto,ssca}/`): start where they stop, and do not copy their text or their questions. "
    "Control Hub and the portals are described in prose with option names in bold, without a menu path that decides: these pages change every month. Local Gateway extracts (IOS XE 17.18 syntax, only commands seen on the Webex or CUBE guide), SIP messages, API requests and JSON go in fenced blocks (```` ```text ````, ```` ```http ````, ```` ```json ````, ```` ```javascript ```` for macros), with example.com names, documentation addresses, fictitious numbers (for example +1 555 0100 to 0199) and `<token>` in place of any credential. "
    "A troubleshooting question gives the evidence that decides (setting, status, call record, message, figure with its threshold) and has one possible cause. An API request is written only as the current developer page shows it (method, path, required fields, scopes): the request tables need a browser that walks the shadow DOM (Playwright is installed); if you can't read a field, don't use it. "
    "No limit, licence, price, language list or release date of a Webex function decides. AI functions: what they do and what an administrator controls. No Expressway mobile and remote access, Jabber, Meeting Server, Video Mesh, Dedicated Instance, H.323, Unified SRST (one sentence of contrast), AXL or UDS. If a site refuses access, don't work around it: use another accepted source and note it. "
), "spri": (
    "Read `factory/reports/A-spri.md` first (facts checked, doubts, changed chapter numbers; the header of `content/spri/course/course.yaml` says which chapter owns a shared subject) and, in `factory/reports/R-cisco-33.md`, the guide list (§3.4, §3.5), the standards (§3.6), the traps (§3.7) and the doubts (anything marked [WS] or [TOC]: open the page before you use it). "
    "SPCOR, written in the same wave, is the core exam: it describes segment routing and configures the basics (`content/spcor/`). ENARSI and ENCOR teach OSPF, BGP basics, route maps, BFD and multicast basics on IOS XE (grep `content/{spcor,enarsi,encor}/`): start where they stop, and do not copy their text or their questions. "
    "IOS XR first, IOS XE second; every command or output says which system runs it. Configuration and `show` output go in ```` ```text ```` blocks with the prompt (`RP/0/RP0/CPU0:R1#` on IOS XR, `R1#` on IOS XE); every command, keyword and output field is one that you saw on a Cisco configuration guide, command reference or tech note for that system. If you can't find an output, use a small table of facts instead of inventing one. Documentation addresses and AS numbers only (192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24, 2001:db8::/32, 10.0.0.0/8 for the core, AS 64496 to 64511 and 65536 to 65551). "
    "A troubleshooting question gives the evidence that decides and has one possible cause; recompute every metric, prefix range, label (SRGB base + index), RPF choice and best path. Default values that decide are in the stem, unless the current guide states them for the named system. "
    "No release number, hardware model, TI-LFA tiebreaker priority, TTL security with multihop on IOS XR, default prefix limit or IOS XR dampening default decides. No Telnet, no plain-text or Type 7 password: a keychain. 6to4 and multicast ASM between domains are taught as outdated; the phantom RP gets two questions at most. No automation, QoS, L2VPN, EVPN or L3VPN beyond 6PE and multicast. If a site refuses access, don't work around it: use another accepted source and note it. "
), "spcor": (
    "Read `factory/reports/A-spcor.md` first (facts checked, doubts; the header of `content/spcor/course/course.yaml` says which chapter owns a shared subject) and, in `factory/reports/R-cisco-32.md`, the versions and names, the guide list (§3.6) and the doubts (anything marked [WS] or [TOC]: open the page before you use it). `factory/reports/R-cisco-33.md` §3.7 lists traps read on the IOS XR pages. "
    "SPRI, written in the same wave, is the concentration exam that goes further on BGP faults, RPL, multicast and segment routing (`content/spri/`). ENCOR and ENARSI teach OSPF, BGP basics, route maps, CoPP, QoS and NETCONF on IOS XE (grep `content/{encor,enarsi,spri}/`): do not copy their text or their questions. The reader has CCNA level: define a provider term before you use it, unless chapter 11 or 12 owns it. "
    "IOS XR first, IOS XE second; every command or output says which system runs it. Configuration and `show` output go in ```` ```text ```` blocks with the prompt (`RP/0/RP0/CPU0:R1#` on IOS XR, `R1#` on IOS XE); every command, keyword and output field is one that you saw on a Cisco configuration guide, command reference or tech note for that system. If you can't find an output, use a small table of facts instead of inventing one. Documentation addresses and AS numbers only (192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24, 2001:db8::/32, 10.0.0.0/8 for the core, AS 64496 to 64511 and 65536 to 65551). "
    "Respect the verb of the topic: \"Describe\" topics (1.1 to 1.4, 1.6, 2.3, 2.7, 3.2, 3.3, 4.1, 5.1, 5.3 to 5.6) ask for behaviour, roles and choices, never for a command to remember. A fault question gives the evidence that decides and has one possible cause; recompute every metric, prefix, label (SRGB base + index), bandwidth and best path. \"RPL\" is spelled out in every stem (routing policy language or ring protection link). "
    "No release number, hardware model, rate, distance, gRPC TLS default or GTSM with multihop on IOS XR decides; behaviour that changed between IOS XR 24.x and 26.x is left out. No Telnet, no plain-text or Type 7 password: a keychain. RESTCONF on IOS XE only; no configuration of BGPsec or 802.1ah. 1.5.3 and 1.6.1 have no Cisco definition: the stem says what is looked for. Left to SPRI: dampening, MSDP, Auto-RP, BSR, SRLG, Tree SID, mapping server, 6PE, 6to4. If a site refuses access, don't work around it: use another accepted source and note it. "
), "aitech": (
    "Read `factory/reports/A-aitech.md` first (facts checked, doubts; the header of `content/aitech/course/course.yaml` says which chapter owns a shared subject) and, in `factory/reports/R-cisco-34.md`, the sources per topic (§3.3), what never decides a question (§3.4), the disputed terms with their safe wording (§3.5), the traps (§3.6) and the doubts (quotes marked [WF] or [WS]: check them on the page). "
    "AIF-C01 and Generative AI Leader teach the same ideas with a vendor's services, CCNA and AUTOCOR name AI for network engineers (`content/{aif-c01,gcp-gail,ccna,autocor}/`): do not copy their text or their questions, and never name their services. No name of a commercial AI model, assistant, company or tool anywhere (stem, option, exhibit, chapter): \"a hosted large language model\", \"a coding assistant\". MCP is the only protocol named; NIST, OWASP and the EU AI Act may be named without a number, a version trap or a date. "
    "Every question is a situation at work with its constraints and one defensible choice: the case or a stated fact excludes each other option; \"better practice\" alone never decides. No code to write, no configuration, no definition quiz. Useful exhibits: a prompt and its answer, a trace of an agent, a tool description, a small table of cost, latency or quality, a data sample, a policy extract. Every figure that decides (context size, tokens, price, latency) is in the stem, and you recompute it. "
    "No control eliminates prompt injection, RAG or a prompt doesn't make a model truthful, a system prompt is no secret, a valid format isn't safe or true content, a longer context isn't always better, local hosting isn't always cheaper or safer: no right answer may claim the contrary. Never ask whether a jailbreak is a kind of injection, never oppose \"sequential\" and \"chained\", \"agent\" and \"agentic AI\", or \"transparency\" and \"explainability\". MCP: tools, resources, prompts, host, client, server, elicitation; nothing on roots, sampling, logging or sessions. If a site refuses access, don't work around it: use another accepted source and note it. "
), "wlsd": (
    "Read `factory/reports/A-wlsd.md` first (facts checked, doubts; the header of `content/wlsd/course/course.yaml` says which chapter owns a shared subject) and, in `factory/reports/R-cisco-35.md`, the features by topic (§3.2), power (§3.3), licences (§3.4), regulation (§3.5), the values on which pages disagree (§3.6), the embedded controller (§3.7), the tools (§3.8), the coverage (§3.9) and the doubts (quotes marked [WF], [WS], [LM] or [TOC]: check them on the page). "
    "WLCOR teaches RF, antennas, the 9800 configuration model, roaming, guest anchor and RRM basics; WLSI teaches location with Cisco Spaces, QoS and FlexConnect (`content/{wlcor,wlsi}/`): start where they stop, and do not copy their text or their questions. "
    "This is a design exam: a site with its requirements and constraints, then the choice that meets all of them, the missing information, the flaw of a design or the meaning of a survey result. Each wrong option breaks a requirement or a fact stated in the case, and the explanation says which. A command, an output or a heat map described as a table is evidence, never the subject. Recompute every link budget, attenuation, power budget, cell or client count, cable length and controller capacity. "
    "A value that decides is in the stem (consumption of an access point, wall loss, capacity of a model, threshold of a phone) or belongs to a named kind of network and to the current guide; never oppose two values of one row of §3.6. Catalyst 9800 and IOS XE 17.18.x only: no AireOS command, no Prime Infrastructure, no AirMagnet. Survey tools: what they are for and how to read a metric, never a menu, a price or an owner. No price or part number of a licence. Anchor priority by name (primary, secondary, tertiary), no keepalive range, \"under a second\" for SSO and \"about a minute\" for N+1. The embedded controller on access points is end of sale and never the answer for a new site. For 6 GHz, the region is in the stem. If a site refuses access, don't work around it: use another accepted source and note it. "
)}.get(cert, "")


def questions():
    import math
    obj = yaml.safe_load(open(f"{ROOT}/content/{cert}/objectives.yaml"))
    plan = json.load(open(f"{ROOT}/factory/plans/{cert}.json"))
    b = bp["blueprint"]; short = cert.replace("-", "")
    total = plan.get("bankTotal") or math.ceil(b["questionCount"]["max"] * 10 * 1.05)
    mix = {k: (v["min"] + v["max"]) / 2 for k, v in b["typeMix"].items()}; ms = sum(mix.values())
    dm = b["difficultyMix"]
    ws = sum((d["weight"]["min"] + d["weight"]["max"]) / 2 for d in bp["domains"])
    ids = []
    for d in bp["domains"]:
        dq = round(total * (d["weight"]["min"] + d["weight"]["max"]) / 2 / ws)
        groups = obj[d["code"]]
        topic = lambda g: ".".join(g["objectives"][0]["code"].split(".")[:2])
        tw = {topic(g): TOPIC_WEIGHT.get(topic(g), 1.0) for g in groups}; tws = sum(tw.values())
        counts = []
        for g in groups:
            n = dq * tw[topic(g)] / tws
            ow = [OBJECTIVE_WEIGHT.get(o["code"], 1.0) for o in g["objectives"]]
            counts += [[o["code"], n * w / sum(ow)] for o, w in zip(g["objectives"], ow)]
        # integer counts summing to dq (largest remainders)
        base = [[c, int(x)] for c, x in counts]; rest = dq - sum(x for _, x in base)
        for i in sorted(range(len(counts)), key=lambda i: counts[i][1] - int(counts[i][1]), reverse=True)[:rest]: base[i][1] += 1
        # Cut where the running total crosses each multiple of the target, so that large objectives
        # do not all fall into the last batch; add batches until none exceeds 62 questions.
        def split(ntasks):
            target = dq / ntasks
            chunks, cur, run = [], [], 0
            for o, c in base:
                if cur and run + c / 2 > target * (len(chunks) + 1) and len(chunks) < ntasks - 1:
                    chunks.append(cur); cur = []
                cur.append((o, c)); run += c
            chunks.append(cur)
            return chunks
        ntasks = max(1, math.ceil(dq / 62))
        chunks = split(ntasks)
        while max(sum(c for _, c in ch) for ch in chunks) > 62 and ntasks < len(base):
            ntasks += 1; chunks = split(ntasks)
        for j, ch in enumerate(chunks, 1):
            n = sum(c for _, c in ch); tid = f"Q-{cert}-{d['order']}{chr(96 + j)}"; prefix = f"{short}-{d['order']}{chr(96 + j)}-"
            tm = ", ".join(f"{t} {round(n * v / ms)}" for t, v in mix.items() if round(n * v / ms) > 0)
            lines = "\n".join(f"- `{o}`: {c} questions" for o, c in ch)
            others = [f"`{short}-{d['order']}{chr(96 + i)}-`" for i in range(1, len(chunks) + 1) if i != j]
            write(tid, f"""# Task {tid} — role QUESTIONS, certification {cert.upper()}, domain `{d['code']}`

Read `factory/BRIEF.md` (rules + role QUESTIONS) and `factory/profiles/{cert}.md`.

Write **{n} standalone questions** (no case study, no series) in `content/{cert}/questions/{d['code']}/`, id prefix **`{prefix}`**:

{lines}

Type mix for the batch (approximate): {tm}.
Difficulty mix: easy {round(dm['easy'] * 100)} %, medium {round(dm['medium'] * 100)} %, hard {round(dm['hard'] * 100)} %.
Other batches of this domain, written at the same time: {', '.join(others) or 'none'} (other objectives).
Check: `CERT={cert} npx tsx factory/validate.ts --prefix {prefix}` → `0 problem(s)`.
""")
            ids.append(tid)
    return ids


if mode == "write":
    def run(m):
        return subprocess.run(["python3", f"{ROOT}/factory/make_tasks.py", m, cert], capture_output=True, text=True, check=True).stdout.split()
    ids = run("course") + run("questions")
    for i in ids:
        if i.startswith("Q-"):
            os.remove(f"{ROOT}/factory/tasks/{i}.md")  # make_tasks.py's split, replaced below
    ids = [i for i in ids if not i.startswith("Q-")] + questions()
    for t in ids:
        p = f"{ROOT}/factory/tasks/{t}.md"; s = open(p).read()
        s = s.replace("Read `factory/BRIEF.md` (rules", f"Read `factory/BRIEF.md`, then {BRIEFS} (they override the Microsoft-specific rules) (rules", 1)
        if en_only:
            s = s.replace(f"each in English and French (`content/{cert}/course/chapters/<id>.en.md` and `.fr.md`)", f"**in English only** (`content/{cert}/course/chapters/<id>.en.md`, no `.fr.md`)")
            s += "\n**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).\n"
        if t.startswith("Q-"):
            s += f"\n{TYPES} Model files for `dragdrop` and `ordering`: grep `type: dragdrop` / `type: ordering` in `content/aif-c01/questions/` (format only). Use exhibits (```` ```text ```` blocks: `show` output, configuration, logs, command or tool output, code) in about a third of the questions where the topic allows, as BRIEF-CISCO rule 5–6 says.\n"
        if t.startswith("C-") and NETWORK:
            s += "\nIOS XE commands in ```` ```text ```` blocks with the device prompt; every command, keyword and default value checked on the Cisco command reference or configuration guide.\n"
        elif t.startswith("C-") and NXOS:
            s += "\nNX-OS commands in ```` ```text ```` blocks with the device prompt (`N9K-1(config-if)#`); every command, keyword, feature name and default value checked on the Cisco Nexus 9000 NX-OS configuration guide or command reference for the release the profile names.\n"
        elif t.startswith("C-") and ACI:
            s += "\nCisco ACI is configured on the APIC: describe GUI paths in prose (menu path in bold), REST payloads in ```` ```json ```` or ```` ```xml ```` blocks with real class names, and use the switch or APIC CLI only for `show`, `moquery` and `acidiag` commands in ```` ```text ```` blocks; every menu path, option, default value, class and command checked on the Cisco APIC guides for the release the profile names. No APIC CLI configuration mode (removed in 6.1(2)).\n"
        elif t.startswith("C-") and FIREWALL:
            s += "\nThreat Defense is configured in the Management Center: describe the steps in prose (option names in bold; menu paths only as a help, they changed in 10.0), and use the Threat Defense CLI only for `show`, `packet-tracer`, `capture` and `system support` commands in ```` ```text ```` blocks with the device prompt; every option, action, default value, limit and command checked on the Cisco 10.x guides or the Threat Defense command reference.\n"
        elif t.startswith("C-") and DESIGN:
            s += "\nThis is a design course: for each technology say which requirement it meets, its limits, its cost and its failure modes, with a decision table and one worked example (requirements, options, choice, why the others fail). Use IOS XE extracts in ```` ```text ```` blocks only when a few lines make a design point; every command, limit, timer and default value checked on the Cisco configuration guide or design guide.\n"
        elif t.startswith("C-") and cert == "sdsi":
            s += "\nThis is a security design course: for each approach say which requirement it meets, what it doesn't protect, its limits and its failure modes, with a decision table and one worked example (requirements, options, choice, why the others fail a stated requirement). No device configuration and no command line; a short policy or pipeline extract only when it can be read without knowing a product.\n"
        elif t.startswith("C-") and cert == "dcid":
            s += "\nThis is a data center design course: for each option say which requirement it meets, its limits, its cost in links, ports or operations and its failure modes, with a decision table and one worked example (requirements, options, choice, why the others fail a stated requirement). Use NX-OS, API or tool extracts in ```` ```text ```` or ```` ```json ```` blocks only when a few lines make a design point; every command, limit, timer and default value checked on the Cisco guide.\n"
        elif t.startswith("C-") and cert == "dcit":
            s += "\nThis is a troubleshooting course: each section gives the normal state in two or three sentences, then a table symptom / evidence / cause / fix, and at least one worked case that goes from the symptom to the proof. Every command, field, state, message and default value checked on the Cisco guide or technical note.\n"
        elif t.startswith("C-") and cert in ("ssca", "enna"):
            pass  # EXTRA says how to show the GUI products
        elif t.startswith("C-") and CYBER:
            s += "\nShow evidence as a real analyst sees it, in ```` ```text ```` blocks (log lines, events, tool output, rules, requests), only in layouts and with fields, options and event numbers seen on the tool's documentation; then say what it proves, what it does not prove and what to do next. Every step order, definition and default value checked on the standard or documentation it comes from.\n"
        elif t.startswith("C-"):
            s += "\nEvery command, option, API call and default value (IOS XE, Windows, macOS, Linux, Python, Ansible, security tools…) checked on its official documentation.\n"
        if CYBER:
            s += f"\n{DEFENSIVE}\n"
        if EXTRA:
            s += f"\n{EXTRA}\n"
        s += (f"\nCurrent names and retired products: last bullet of `factory/profiles/{cert}.md`. Verify facts on {DOCS} with WebFetch (today is {TODAY}); "
              f"before writing questions, grep the stems already in `content/{cert}/questions/` and test different decisions. "
              f"Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).\n")
        open(p, "w").write(s)
    print(" ".join(ids))

elif mode == "quiz":
    plan = json.load(open(f"{ROOT}/factory/plans/{cert}.json"))
    course = yaml.safe_load(open(f"{ROOT}/content/{cert}/course/course.yaml"))
    titles = {c["id"]: c["title"]["en"] for c in course["chapters"]}
    short = cert.replace("-", "")
    lang = "English only, localized fields `{ en: … }`, no `fr` key" if en_only else "English and French"
    ids = []
    for c in plan["chapters"]:
        cid = c["id"]
        if not c["objectives"] or cid.startswith("00-"):
            continue
        num = cid.split("-")[0]
        ids.append(write(f"QZ-{cert}-{cid}", f"""# Task QZ-{cert}-{cid} — end-of-chapter quiz, {title}, chapter `{cid}`

Read `factory/BRIEF.md` (role QUESTIONS), {BRIEFS}, `factory/BRIEF-QUIZ.md`, `tools/questions/WRITING_GUIDE.md`, `lib/questions/schema.ts`, the profile `factory/profiles/{cert}.md` (level, formats, traps, current names), the chapter `content/{cert}/course/chapters/{cid}.en.md` ({titles.get(cid, cid)}) and `content/{cert}/objectives.yaml`. Model of a finished quiz: `content/gcp-ace/quizzes/41-iam.yaml` (format only); `dragdrop`/`ordering` format: grep them in `content/aif-c01/questions/`.

Write `content/{cert}/quizzes/{cid}.yaml`: 10 questions, ids `{short}-qz-{num}-01` to `{short}-qz-{num}-10`, {lang}.

- Chapter objectives (each tested at least once): {', '.join(c['objectives'])}.
- Read first and do NOT repeat the mock-exam questions of these objectives (grep the codes in `content/{cert}/questions/`, all subfolders): a different decision, a different trap, different wording.
- {TYPES} Positions 6–10 use at least two formats among {', '.join(formats)}.
- Positions 1–5: difficulty 1→2, consolidation of what the chapter teaches. Positions 6–10: difficulty 3, as hard as the hardest real {title} questions (exhibits welcome), 10 = hardest.
- Facts current on {TODAY}, verified with WebFetch on {DOCS}; references only to pages you fetched; never a retired product as the correct answer.{chr(10) + '- ' + DEFENSIVE if CYBER else ''}{chr(10) + '- ' + EXTRA if EXTRA else ''}

Check: `npx tsx factory/check-quiz.ts {cert} {cid}` → 0 problem(s), no warning. Then reread as a candidate (increasing difficulty, giveaways, ambiguity, subnetting arithmetic) and re-run the check.

Write only the quiz file and `factory/reports/QZ-{cert}-{cid}.md` (doubts, unverified facts, any place where the chapter or a mock-exam question is wrong or out of date). Do not edit chapters or mock-exam questions.
"""))
    print(" ".join(ids))

elif mode == "fix":
    PIPELINE = ("the \"review / FIX notes\" section of `factory/cisco-pipeline.md`" if cert == "ccna"
                else f"the Decisions section and the `{cert}` rows of the Runs and Review / FIX notes sections of `factory/{WAVE.get(cert, 'cisco2')}-pipeline.md`")
    BILINGUAL = "" if en_only else " Every fix to an English text (chapter, question, quiz) is made in the French text too, so both say the same thing."
    common = f"""Read `factory/BRIEF.md`, {BRIEFS} and `factory/profiles/{cert}.md` (last bullet: current names, retired products). Verify every change on {DOCS} with WebFetch, and every IOS XE command and keyword on the Cisco command reference. Fix only what the docs confirm; if a deciding fact cannot be confirmed, rewrite so nothing depends on it. Keep ids, objectives, types, difficulty, section markers and `status: draft`. Do not create or delete files. No git, no sub-agents, no model identifier in any file. Also read {PIPELINE} (orchestrator notes, settled facts).{BILINGUAL}
"""
    ids = []
    for d in bp["domains"]:
        code, order = d["code"], d["order"]
        ids.append(write(f"FIX-{cert}-bank-{code}", f"""# Task FIX-{cert}-bank-{code} — correction pass, question bank, domain `{code}`

{common}
Scope: `content/{cert}/questions/{code}/**` only (other agents fix the other domains, the quizzes and the course at the same time).
1. Read every `factory/reports/Q-{cert}-{order}*.md` and settle each doubt the docs can settle; fix the questions concerned.
2. Retired or renamed product as a correct answer, or a command/keyword/default value contradicted by the docs: fix.
3. Exhibits: the configuration, the `show` output and the answer must agree; recompute every subnet, wildcard mask and routing decision.
4. Near-duplicates across batches of this domain (same objective, same decision): rewrite one; same decision with opposite answers: make sure both are right for their stems.
5. Reference titles without the full page title: correct them.
Checks: `npm run -s content:validate -- --cert {cert}` → 0 problem(s), 0 warning(s) for your files. Report `factory/reports/FIX-{cert}-bank-{code}.md` (one line per changed file + source URL; then "Not confirmed / left as is"). Final answer: ONE line.
"""))
    ids.append(write(f"FIX-{cert}-course", f"""# Task FIX-{cert}-course — correction pass, course chapters and quizzes

{common}
Scope: `content/{cert}/course/chapters/*` and `content/{cert}/quizzes/*`, plus `factory/profiles/{cert}.md` if a trap there is outdated. Bank questions are fixed by the FIX-{cert}-bank-* tasks: change one only if a chapter fix makes it wrong, and say so in the report.
Read `factory/reports/C-{cert}-*.md`, the chapter remarks in `factory/reports/Q-{cert}-*.md` and `factory/reports/QZ-{cert}-*.md`, and `factory/reports/FIX-{cert}-bank-*.md`. Fix every chapter error they flag; add a sentence for a gap only when a quiz or bank question relies on it or it is a classic exam point. Fix quiz questions whose answer was unconfirmed or relied on something the chapter does not teach.
Checks: `npm run -s content:validate -- --cert {cert}` → 0 problem(s), 0 warning(s); `npx tsx factory/check-cert.ts {cert}` → 0; `npx tsx factory/check-quiz.ts {cert}` → 0. Report `factory/reports/FIX-{cert}-course.md` (one line per changed file + source URL; then "Not confirmed / left as is"). Final answer: ONE line.
"""))
    print(" ".join(ids))
