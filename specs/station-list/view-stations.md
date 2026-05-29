# Login

<!-- status: generated -->
<!-- generated: tests/station-list/view-stations.spec.ts -->



### Pre-condition
Credentials are loaded from `.env` — copy `.env.example` to `.env` and fill in your values:
```
TEST_USER=your@email.com
TEST_PASS=yourpassword
```

## Scenarios

### Search for station id
1. Navigate to Assets > Station List
2. In the search field, fill in nev1158619 and search
3. Assertthat 1158619 exists

