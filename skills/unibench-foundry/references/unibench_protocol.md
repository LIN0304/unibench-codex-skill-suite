# UniBench Protocol

Use planning mode until the target UniBench checkout, allowed providers, and artifact root are known.

Required provenance for score-bearing work:

- model id and version
- benchmark id and version
- dataset split
- UniBench version or commit
- config hash
- hardware and runtime profile
- seed
- artifact paths
- risk status

Requests that cannot meet this bar should return a plan or caveated report, not benchmark claims.

