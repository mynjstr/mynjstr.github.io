---
order: 2
title: "Enterprise Network Architecture"
field: "Network engineering"
meta: "Group project · 2026"
stack: ["Packet Tracer","Cisco IOS","OSPF","HSRP","VLANs"]
finding: "A two-floor office network with 136 links, separate VLANs and redundant uplinks."
contribution: "I traced a failed ping to a missing return route and verified the repair in Packet Tracer."
summary: "I led documentation and handover for a two-floor office simulation. Our team separated departments into VLANs and connected each access switch to two upstream switches."
noteTitle: "Why the ping failed"
---

The HR workstation could send a packet to the simulated ISP, but the ISP router had no return route to the office. I restored that route and repeated the test. The workstation received a reply.

I also checked 136 links against the equipment list and corrected the budget. The ping verified one route in the lab. Failover and individual services need separate tests.
