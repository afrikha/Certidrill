# QZ-encc-32-tunnels-to-aws

10 questions (5 single, 4 multi, 1 ordering), objective 3.1.1. The correct answer is never the only longest option in the `single` questions. No configuration was run on a router or in AWS.

| Position | Decision tested |
| --- | --- |
| 01 | Format of a pre-shared key |
| 02 | Transit Gateway Connect: BGP only, one GRE tunnel for each peer |
| 03 | Objects that the second tunnel can reuse |
| 04 | Longest lifetimes that AWS accepts |
| 05 | DF bit cleared, fragmentation before encryption |
| 06 | Connect peer: GRE source and second BGP session |
| 07 | Order of a private IP VPN |
| 08 | VPN connection with BGP, not Connect over the internet |
| 09 | AES-GCM in phase 2 to keep the MTU behind NAT |
| 10 | Change of internet provider without interruption |

## Sources

AWS pages: tunnel options, customer gateway requirements and best practices, Transit Gateway Connect, private IP VPN (two pages), endpoint replacements, customer gateway options. IOS XE 17.x IKEv2 guide.

## Doubts

- 05: the behavior of the application (it ignores the ICMP messages) is given in the stem. AWS describes this case in its best practices.
- 06: AWS documents that GRE packets with another source or destination are treated as traffic of the transport attachment. The effect in the question ("no traffic passes") follows from this sentence and wasn't tested.
- 07: the stem says that each step uses only values that already exist. The order rests on this rule and on the AWS procedure.
- 10: the effects of the AWS changes are given in the exhibit.

## Chapter to complete / correct

No wrong sentence was found in `32-tunnels-to-aws`. These points are missing from the chapter:

- Ranges of the lifetimes: phase 1 from 900 to 28,800 seconds, phase 2 from 900 to 3,600 seconds and lower than phase 1. AWS adds that different lifetimes at the two ends can interrupt the tunnel. Tested in 04. Source: https://docs.aws.amazon.com/vpn/latest/s2svpn/tunnel-configure.html
- A change of the customer gateway makes both tunnels unavailable, while a change of the tunnel options affects one tunnel. Tested in 10. Source: https://docs.aws.amazon.com/vpn/latest/s2svpn/endpoint-replacements.html
- GRE packets of a Connect peer with a wrong outer address are treated as traffic of the transport attachment. Tested in 06. Source: https://docs.aws.amazon.com/vpc/latest/tgw/tgw-connect.html
- Private IP VPN: the outside address of the router should be a loopback or LAN address, not the point-to-point address of Direct Connect. Not tested. Source: https://docs.aws.amazon.com/vpn/latest/s2svpn/private-ip-dx-steps.html

## Access

- The AWS pages were read with curl. No site refused access.
- The AWS pages contain the link "View a markdown version of this page". It wasn't followed.
- This report was written after the quiz of chapter 33 (see the report of chapter 31).
