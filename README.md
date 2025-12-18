<!-- Raw un edited thus far ... just notes -->
This app explores using the Scryfall MTG API
Scryfall (SF) provides a REST-like API for ingesting MTG card data programmatically. The API exposes information available on the regular site in easy-to-consume formats.
The use of Scryfall data and images are provided as part of the
Wizards of the Coast Fan Content Policy

- A user can save individual cards in savedCards for general quick access.
- Collections are more structured:
      Commander,
      Standard,
      Modern,
      Limited,
      DeckList,
      SetCollection,
      GeneralCollection,
      Binder,
      Sub-collections allow decks to have sideboards or subfolders.

User Model - save cards and collections forthe user
SavedCard Model - Represents individual Magic cards saved by a user. Save cards into `SavedCard` collection. This must happen before adding cards to collections.
Collection Model - Various formats and storing techniques for cards

JWT ownership 
using REST semantics
used params & body 
routes consistent, predictable, and secure
validated domain rules (MTG legality, quantities, etc.)
real backend engineering


=================================================
🔹🔹🔹🔹🔹 BACKEND POSTMAN TESTS  🔹🔹🔹🔹🔹
=================================================
BASE ROUTE: http://localhost:8080
=================================================


=================================================
🔹🔹🔹 AUTH - register and login user  🔹🔹🔹🔹
=================================================
🔹ROUTE http://localhost:8080/api/auth
=================================================
🔹🔹🔹REGISTER USER🔹🔹🔹       - working ✓
=================================================
🔹ROUTE POST /register 

🔹BODY
    {
      "userName": "orchard",
      "email": "orchard@example.com",
      "password": "hpw123"
    }

🔹SCRIPT
    const res = pm.response.json();
    pm.environment.set("USER_ID", res.user._id);

🔹PAYLOAD 
{
    "user": {
        "userName": "orchard",
        "email": "orchard@example.com",
        "password": "$2b$10$CUrNxwAjmHR/Rqd7TYMnj.a0xrcazOn19kf4ReMSImEQP104RD2nq",
        "savedCards": [],
        "collections": [],
        "_id": "6943a04e0fb0290b6792959a",
        "createdAt": "2025-12-18T06:33:50.323Z",
        "updatedAt": "2025-12-18T06:33:50.323Z",
        "__v": 0
    }
}
-------------------------------------------------

🔹LOGIN USER🔹- working ✓
=================================================
🔹ROUTE POST /login 

🔹BODY
{
"email": "orchard@example.com",
"password": "hpw123"
}

🔹POSTMAN ENV VARIABLE
    const res = pm.response.json();
    pm.environment.set("TOKEN", res.token);

🔹NOTES
- JWT used to securely transmit information 
between a client and a server as a JSON object
- used with authMiddleware.js{}

🔹PAYLOAD 
{
    "message": "Login successful",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5NDBiYjRkODIyM2M1OTExZjcxNzYyNyIsImlhdCI6MTc2NTg1MDA5NSwiZXhwIjoxNzY2NDU0ODk1fQ.Lgy0r6YG5pPvsPheQx50EkNF5hUffQJc24CN2sgoDhk",
    "user": {
        "id": "6940bb4d8223c5911f717627",
        "email": "orchard@example.com"
    }
}
=================================================


=================================================
=================================================
🔹🔹🔹🔹🔹🔹🔹 CARDS API 🔹🔹🔹🔹🔹🔹🔹🔹
=================================================
🔹BASE ROUTE /api/cards
=================================================

=================================================
=================================================
🔹🔹🔹SEARCH CARD USING SCRYFALL API 🔹🔹🔹🔹
=================================================
  - External - PUBLIC - routes (no token rqd)
  - uses Scryfall API to search
  - uses scryfallController 
=================================================
🔹SEARCH

🔹ROUTE GET /sf/search?q=black+lotus  - working ✓

🔹PAYLOAD - [{...},{...}]
-------------------------------------------------
🔹SEARCH

🔹ROUTE GET /sf/bd8fa327-dd41-4737-8f19-2cf5eb1f7cdd
  - uses scryfall id

🔹PAYLOAD - {...}

=================================================
=================================================
🔹🔹🔹SEARCH CARD USING INTERNAL ROUTES 🔹🔹🔹 
=================================================
- Internal routes - search/save/retreive/show 
  - uses savedCardController  
  - All Internal requests are protected using 
      authMiddleware
  - All Internal requests require:
    - Authorization: Bearer {{TOKEN}} in headers
=================================================
🔹SEARCH - working ✓
- pre-req: a saved card
🔹ROUTE GET /search?q=black+lotus  
🔹PAYLOAD - [{...},{...}]
-------------------------------------------------
🔹SEARCH - working ✓
🔹ROUTE GET /bd8fa327-dd41-4737-8f19-2cf5eb1f7cdd 
    use SF card id as param 
🔹PAYLOAD - { ...Black Lotus }

=================================================
🔹🔹🔹CARDS TO SAVE 🔹🔹🔹 
=================================================
CARDS - SFid
🔹Cards to test STANDARD validation
LEGAL
- Llanowar Elves: 6a0b230b-d391-4998-a3f7-7b158a0ec2cd L
- Absolving Lammasu: bd6e71a1-713e-4eca-bd65-9f0638c16794 L
- Honored Dreyleader: bc5ee537-52e1-474a-9326-dfacc2a758ab L
- Seasoned Warrenguard: 90873995-876f-4e89-8bc7-41a74f4d931f L
NOT LEGAL
- Alabaster Dragon: 3a2fcc23-ac09-4ada-b194-424739c9c734 NL
- Azure Drake: 6653bce7-b0fc-49e3-8f45-f0bfcade8870 NL
- Kaalia: e71c8c39-3fbb-4a42-9cf6-b3224f5a56fc NL
- Time Walk: 70901356-3266-4bd9-aacc-f06c27271de5 NL
- Battle Cry Goblin: 9766a427-2bb3-4028-a502-d1194cdc93aa NL
- Abandon Hope: 942cf220-472c-48f6-8f60-993939ea5ab8 NL
- Deathgazer: 76502ffc-a26b-4207-a565-044898875f43 NL
- Black Lotus: bd8fa327-dd41-4737-8f19-2cf5eb1f7cdd NL


🔹Cards to test MODERN validation
LEGAL 
- Deathgazer: 76502ffc-a26b-4207-a565-044898875f43 L
- Llanowar Elves: 6a0b230b-d391-4998-a3f7-7b158a0ec2cd L
- Azure Drake: 6653bce7-b0fc-49e3-8f45-f0bfcade8870 L
- Absolving Lammasu: bd6e71a1-713e-4eca-bd65-9f0638c16794 L
- Kaalia: e71c8c39-3fbb-4a42-9cf6-b3224f5a56fc L
NOT LEGAL
- Black Lotus: bd8fa327-dd41-4737-8f19-2cf5eb1f7cdd NL
- Alabaster Dragon: 3a2fcc23-ac09-4ada-b194-424739c9c734 NL
- Time Walk: 70901356-3266-4bd9-aacc-f06c27271de5 NL
- Battle Cry Goblin: 9766a427-2bb3-4028-a502-d1194cdc93aa NL
- Abandon Hope: 942cf220-472c-48f6-8f60-993939ea5ab8 NL


🔹Cards to test COMMANDER validation
LEGAL
- Kaalia: e71c8c39-3fbb-4a42-9cf6-b3224f5a56fc L
- Battle Cry Goblin: 9766a427-2bb3-4028-a502-d1194cdc93aa L
- Abandon Hope: 942cf220-472c-48f6-8f60-993939ea5ab8 L
- Llanowar Elves: 6a0b230b-d391-4998-a3f7-7b158a0ec2cd L
- Alabaster Dragon: 3a2fcc23-ac09-4ada-b194-424739c9c734 L
- Azure Drake: 6653bce7-b0fc-49e3-8f45-f0bfcade8870 L
- Absolving Lammasu: bd6e71a1-713e-4eca-bd65-9f0638c16794 L
- Deathgazer: 76502ffc-a26b-4207-a565-044898875f43 L
NOT LEGAL
- Time Walk: 70901356-3266-4bd9-aacc-f06c27271de5 NL
- Black Lotus: bd8fa327-dd41-4737-8f19-2cf5eb1f7cdd NL
    (actually Banned from Commander decks)

=================================================
🔹🔹🔹SAVE CARD🔹🔹🔹             - working ✓
=================================================
🔹ROUTE POST /save 

🔹BODY
- use scryfallId not mongodb _id
{
  "scryfallId": "90873995-876f-4e89-8bc7-41a74f4d931f",
}

🔹PAYLOAD
{
    "message": "Card saved",
    "savedCard": {
        "userId": "693f8122fa856235661df5d8",
        "scryfallId": "90873995-876f-4e89-8bc7-41a74f4d931f",
        "name": "Seasoned Warrenguard",
        ...
        },
        "_id": "694081220591e6b9ef560c32",
        "createdAt": "2025-12-15T21:44:02.951Z",
        "__v": 0
}

=================================================
🔹🔹🔹SAVE CARD - DUPLICATE SAVE🔹🔹- working ✓
=================================================
🔹ROUTE POST /save 

🔹BODY
{
  "scryfallId": "90873995-876f-4e89-8bc7-41a74f4d931f",
}

🔹PAYLOAD
  {
    "message": "Card already saved",
    ...
  }

================================================
🔹🔹🔹DELETE SAVED CARD🔹🔹🔹 - working ✓
=================================================
🔹ROUTE DELETE /api/cards/delete 
- use scryfallId not mongodb _id

🔹BODY
{
  "scryfallId": "9766a427-2bb3-4028-a502-d1194cdc93aa"
}

🔹PAYLOAD
{"message":"Card deleted successfully","card":{ ... "scryfallId":"9766a427-2bb3-4028-a502-d1194cdc93aa","name":"Battle Cry Goblin", ...}}

=================================================
🔹🔹🔹GET ALL SAVED CARDS FOR A USER🔹🔹🔹 
=================================================
🔹ROUTE  GET /api/cards/saved        working ✓
- user id token passed through headers JWT

🔹PAYLOAD
[{...card}, {...card}, ...]

=================================================
🔹🔹🔹GET SPECIFIC SAVED CARD FOR A USER🔹🔹🔹 
=================================================
🔹ROUTE  GET /:id       working ✓
- user id token passed through headers JWT
- pass mdb _id value for card

🔹PAYLOAD
{ ... }


=================================================
=================================================
🔹🔹 COLLECTIONS - a place to collect cards 🔹🔹
=================================================
🔹BASE ROUTE /api/collections
🔹HEADER for all requests
    - Authorization: Bearer {{TOKEN}}
🔹COLLECTION TYPES
=================================================

=================================================
🔹DECK FORMAT COLLECTION TYPES:
----------------------------
  - Commander,        <------------:::::
  - Limited,
  - Modern,
  - Standard",        <------------:::::
  - Pauper: - {"error":"Failed to create collection"}

🔹OTHER COLLECTION TYPES:
----------------------
  - Binder,
  - DeckList,
  - GeneralCollection,
  - SetCollection,
  
=================================================
🔹COLLECTION RULES
=================================================
- Each Collection has their own set of rules.
- Some more complicated than othes.
- Used a set COLLECTION VALIDATORS to use the
     rules to validate each type of collection

- Refer to collection validators below
=================================================


=================================================
=================================================
🔹COLLECTION VALIDATORS🔹
=================================================
validators/
  collectionValidator.js
  index.js
  rules/
    shared/
      validateCardExists.js
      validateCardQuantity.js
      ValidateCardQuantityLimit.js
    commander/
      validateCommanderIsLegendary.js
      validateCommanderDeckSize.js
      validateCommanderSingleton.js
      validateCommanderColors.js
      validateCommanderBannedList.js
    standard/
      validateStandardDeckSize.js
      validateStandardMaxCopies.js ---> 
      validateStandardLegalSet.js
      validateStandardBannedList.js
    modern/
      validateModernDeckSize.js
      validateModernMaxCopies.js
      validateModernBannedList.js
    limited/
      validateLimitedDeckSize.js
    decklist/
      validateDeckListIsListOnly.js
    setcollection/
      validateSetCollectionCardOwnership.js
      validateSetCollectionSetMatch.js
    generalcollection/
      validateGeneralCollectionAnyCard.js
    binder/
      validateBinderAnyCard.js


=================================================
=================================================
🔹🔹🔹🔹🔹COLLECTION VALIDATION 🔹🔹🔹🔹🔹🔹
=================================================
🔹Validation Strategy🔹          - important 
=================================================
Two classes of validation results:

- HARD ERRORS (BLOCK SAVE)
  - Errors block persistence to database.

- WARNINGS (ALLOW SAVE)
  - Warnings annotate state.

=================================================
🔹HARD ERRORS🔹
=================================================
Occur when the collection is illegal.

If any errors exist, collection is illegal:
- collection must NOT save
- quantity update must rollback
- add-card rule must fail
- frontend must block progression

Examples
- Card not legal in format
- Exceeds max copies
- Deck size invalid
- Banned card
- Commander rules violated

=================================================
🔹WARNINGS🔹
=================================================

Occur when collection is legal 
- suboptimal or incomplete

If only warnings exists:
- collection saves
- user is informed of the warning
- frontend to highlight issues

Examples
- Deck below minimum size
- Sideboard incomplete
- Commander deck not at recommended size
- Limited pool smaller than typical

=================================================
=================================================
🔹🔹CARD QUANTITY & COLLECTION VALIDATION🔹🔹🔹
=================================================
🔹ROUTE  PATCH  /api/collections
    /:collectionId/cards/:cardId/quantity

🔹ROUTE NOTES
- primary stress test for the validators
- updates only quantity
- never adds cards
- never bypasses validation
- enforces ownership
- validates before saving

| Case                               | Result    |
| ---------------------------------- | --------- |
| Quantity causes max-copy violation | hard stop |
| Quantity causes deck size overflow | hard stop |
| Quantity causes under-min size     | warning   |
| Quantity valid                     | save      |


=================================================
=================================================
🔹🔹🔹HOW COLLECTION VALIDATION WORKS🔹🔹🔹🔹
=================================================
- validators/index.js
- validators/collectionValidator.js
- validators/rules ...

index
-------------------------------------------------
- A plugin loader for validation rules

collectionValidator 
-------------------------------------------------
- the orchestrator

It does NOT:
- know HTTP
- touch MongoDB
- mutate collections
- decide ownership

It ONLY does:
- selects which rule groups apply
- runs rule functions
- aggregates errors and warnings
- returns a deterministic result

Validators decide whether saving is allowed.

Controllers decide whether to save.

will:
- detect collection.type
- load shared validators
- load type-specific validators
- return { errors: [], warnings: [] }

- The saved collection is always legal
- No illegal state ever persists
- Frontend cannot “cheat”

=================================================


=================================================
=================================================
TESTS
=================================================
- STANDARD DECK TESTS
- COMMANDER DECK TESTS
=================================================


=================================================
=================================================
🔹🔹🔹🔹STANDARD COLLECTION VALIDATION🔹🔹🔹🔹
=================================================
🔹TEST 1 — Create an empty Standard collection
=================================================
🔹ROUTE POST /                      - working ✓

🔹BODY
{
  "name": "Standard Test Deck",
  "type": "Standard"
}

🔹PAYLOAD - 201 Created
{
    "collection": {
        "name": "Standard Test Deck",
        "type": "Standard",
        "userId": "6940c7508223c5911f71762f",
        "cards": [],
        "subCollections": [],
        "_id": "6941f0bc1dbf9a8bff0ad28e",
        "createdAt": "2025-12-16T23:52:28.929Z",
        "__v": 0
    }
}

=================================================
🔹TEST 2 — Add a Standard-legal card  - working ✓
=================================================
🔹ROUTE POST
/{{STD_COLLECTION_ID}}/add-card/{{LEGAL_CARD_ID}}

🔹BODY - no body

🔹PAYLOAD
{
    "message": "Card added successfully",
    "collection": {
        "_id": "6943ac0c0fb0290b679295bf",
        "name": "Standard Test Deck",
        "type": "Standard",
        "userId": "6943a0970fb0290b6792959d",
        "cards": [
            {
                "card": {
                    ...
                    "name": "Honored Dreyleader",
                    ...
                },
                "quantity": 1,
                "_id": "6941f32a1dbf9a8bff0ad294"
            }
        ],
        "subCollections": [],
        ...
    },
    "warnings": [
        "Standard decks must contain at least 60 cards."
    ]
}

=================================================
🔹TEST 3 — Validate clean Standard deck - working ✓
=================================================
🔹ROUTE  POST  /{{collectionId}}/validate

🔹BODY - no body

🔹PAYLOAD
{
    "message": "Collection is valid",
    "warnings": [
        "Standard decks must contain at least 60 cards."
    ]
}

=================================================
🔹TEST 4 — Add card from NON-Standard set - error
=================================================
🔹ROUTE POST                           - working ✓
/{{STD_COLLECTION_ID}}/add-card/{{STD_NON_LEGAL_CARD_ID}}

🔹BODY - no body

🔹PAYLOAD   400 Bad Request - card not saved
{
    "message": "Collection validation failed",
    "errors": [
        "\"Black Lotus\" is not from a Standard legal set."
    ],
    "warnings": [
        "Standard decks must contain at least 60 cards."
    ]
}

=================================================
🔹TEST 5 — Add an existing card again   - working ✓
=================================================
🔹ROUTE POST
/{{STD_COLLECTION_ID}}/add-card/{{LEGAL_CARD_ID}}

🔹BODY - no body

🔹PAYLOAD    400 Bad Request - does not save quantity = 1
{
    "errors": [
        "Card already exists in collection.
         Cards qty updated from frontend
         Use PATCH /quantity to adjust."
    ]
}

=================================================
🔹TEST 6 — Increase quantity of existing card 
- this will be a front end route      - working ✓
=================================================
🔹ROUTE PATCH                          
/{{collectionId}}/update-card/{{addedCardId}}/quantity

🔹BODY
{
  "quantity": 2
}

🔹PAYLOAD
{
    "message": "Quantity updated",
    "card": {
        "id": "6940cbb88223c5911f717642",
        "name": "Honored Dreyleader",
        "quantity": 2
    },
    "warnings": [
        "Standard decks must contain at least 60 cards."
    ],
    "collection": {
        "_id": "6941f0bc1dbf9a8bff0ad28e",
        "name": "Standard Test Deck",
        "type": "Standard",
        "userId": "6940c7508223c5911f71762f",
        "cards": [
            {
                "card": {
                   ... },
                "quantity": 2,
                "_id": "6941f32a1dbf9a8bff0ad294"
            }
        ],
        "subCollections": [],
       ...
    }
}

=================================================
🔹TEST 7 — Exceed quantity of existing card 
=================================================
🔹ROUTE PATCH                         - working ✓
{{STD_COLLECTION_ID}}/update-card/{{LEGAL_CARD_ID}}/quantity

🔹BODY
{
  "quantity": 10
}

🔹PAYLOAD
{
    "message": "Collection validation failed",
    "errors": [
        "\"Honored Dreyleader\" exceeds the maximum of 4 copies allowed in Standard."
    ],
    "warnings": [
        {
            "card": "Honored Dreyleader",
            "quantity": 10,
            "max": 4,
            "message": "Quantity exceeds max allowed for Standard"
        },
        "Standard decks must contain at least 60 cards."
    ]
}

=================================================
🔹TEST 8 — Remove card from collection  - working ✓
=================================================
🔹ROUTE   DELETE
/{{STD_COLLECTION_ID}}/remove-card/{{LEGAL_CARD_ID}}

🔹PAYLOAD
{
    "message": "Card removed",
    "collection": {
        "_id": "6941f0bc1dbf9a8bff0ad28e",
        "name": "Standard Test Deck",
        "type": "Standard",
        "userId": "6940c7508223c5911f71762f",
        "cards": [],
        "subCollections": [],
        "createdAt": "2025-12-16T23:52:28.929Z",
        "__v": 2
    },
    "warnings": [
        "Standard decks must contain at least 60 cards."
    ]
}
=================================================



=================================================
=================================================
🔹🔹🔹 COMMANDER COLLECTION VALIDATION🔹🔹🔹🔹
=================================================
TEST 1 — Create an empty Commander collection
=================================================
🔹ROUTE POST /                      - working ✓

🔹BODY
{
  "name": "Commander Test Deck",
  "type": "Commander"
}

🔹PAYLOAD - 201 Created
{
    "collection": {
        "name": "Commander Test Deck",
        "type": "Commander",
        "userId": "694314b6a1e63d6b9efc2cce",
        "cards": [],
        "commander": null,
        "subCollections": [],
        "_id": "694369b53d1c90e74a59e4c1",
        "createdAt": "2025-12-18T02:40:53.385Z",
        "__v": 0
    }
}

=================================================
🔹TEST 2 — Add a Commander-legal card  - working ✓
=================================================
- Add a GREEN card first (no commander yet)
- Commander validation is skipped at this stage

🔹ROUTE POST
/{{CMD_COLLECTION_ID}}/add-card/{{LEGAL_CARD_ID}}

🔹BODY - no body

🔹PAYLOAD - allowed to save a non legendary card 
{
    "message": "Card added successfully",
    "card": {
        "name": "Honored Dreyleader",
        "quantity": 1
        ...
    }
}

=================================================
🔹TEST 3 — Add a commander card
=================================================
🔹ROUTE POST                        - working ✓
/{{CMD_COLLECTION_ID}}/add-card/{{COMMANDER_CARD}}

🔹BODY - no body

🔹PAYLOAD
{
    "message": "Card added successfully",
    "card": {
        "name": "Kaalia of the Vast",
        "quantity": 1
    }
}

=================================================
TEST 4 — Add an existing card again  - working ✓
=================================================
🔹ROUTE POST
/{{CMD_COLLECTION_ID}}/add-card/{{LEGAL_CARD_ID}}

🔹BODY - no body

🔹PAYLOAD    400 Bad Request - does not save quantity still 1
{
    "errors": [
        "Card already exists in collection.
         Cards qty updated from frontend
         Use PATCH /quantity to adjust."
    ]
}

=================================================
🔹TEST 5 — Set the commander using non leg crt crd
=================================================
🔹ROUTE PATCH                          - working ✓
/{{CMD_COLLECTION_ID}}/commander/{{LEGAL_CARD_ID}}

🔹BODY - no body

🔹PAYLOAD    400 Bad Request
{
    "message": "Commander must be a legendary creature"
}

=================================================
🔹TEST 6 — Set the commander using leg crt card  - working ✓
=================================================
🔹ROUTE PATCH                          
/{{CMD_COLLECTION_ID}}/commander/{{COMMANDER_CARD}}

🔹BODY - no body

🔹PAYLOAD    200 OK
{
    "message": "Commander set successfully",
    "commander": {
        "id": "6943163ca1e63d6b9efc2ce2",
        "name": "Kaalia of the Vast",
        "typeLine": "Legendary Creature — Human Cleric"
    },
    "collectionId": "69432472262724fb6fb4e963"
}

=================================================
🔹TEST 7 — Validate collection       - working ✓
=================================================
ROUTE POST
/{{CMD_COLLECTION_ID}}/validate

BODY - no body

PAYLOAD   200 OK
{
    "message": "Collection validation failed",
    "errors": [
        "\"Honored Dreyleader\" is outside the commander's color identity."
    ],
    "warnings": [
        "Commander deck must contain exactly 100 cards, found 2."
    ]
}


=================================================
🔹TEST 8 — Increase quantity of existing card  - working ✓
=================================================
🔹ROUTE PATCH 
/{{CMD_COLLECTION_ID}}/update-card/{{LEGAL_CARD_ID}}/quantity

🔹BODY
{
  "quantity": 3
}

🔹PAYLOAD   400 BAD REQUEST   doesn't add to quantity stays at 
{
    "message": "Collection validation failed",
    "errors": [
        "\"Honored Dreyleader\" is outside the commander's color identity.",
        "\"Honored Dreyleader\" violates Commander singleton rule (found 2)."
    ],
    "warnings": [
        {
            "card": "Honored Dreyleader",
            "quantity": 2,
            "max": 1,
            "message": "Quantity exceeds max allowed for Commander"
        },
        "Commander deck must contain exactly 100 cards, found 3."
    ]
}

=================================================
🔹TEST 9 — Remove card from collection  - working ✓
=================================================
🔹ROUTE   DELETE
/{{STD_COLLECTION_ID}}/remove-card/{{LEGAL_CARD_ID}}

🔹PAYLOAD  200 OK 
{
    "message": "Card removed",
    "collection": {
        "_id": "694235483460c8d32c5135f8",
        "name": "Commander Test Deck",
        "type": "Commander",
        "userId": "6940c7508223c5911f71762f",
        "cards": [
            {
                "card": {...},
                "quantity": 1,
                "_id": "694237d25d515858d5784b81"
            }
        ],
        "commander": "69420434fd39ec07fa906246",
        "subCollections": [],
        ...
    },
    "warnings": []

}

=================================================
🔹TEST 10 — Unset commander card    - working ✓
=================================================
🔹ROUTE   PATCH
{{BASE_URL}}/api/collections/{{CMD_COLLECTION_ID}}/unset-commander

🔹PAYLOAD  200 OK 
{
    "message": "Commander unset successfully",
    "collectionId": "694235483460c8d32c5135f8"
}

=================================================
🔹🔹OTHER COLLECTION FORMATS VALIDATION🔹🔹🔹🔹
=================================================
 ....





| Stage             | Behaviour                           |
| ----------------- | ----------------------------------- |
| Add card          | Validate → **block save on errors** |
| Save card         | If valid → save with `quantity: 1`  |
| Adjust quantity   | Validate quantity rules only        |
| Validate endpoint | Returns `{ errors, warnings }` only |

- Postman never calls individual validators
- Postman only tests behavior via routes
- test by collection type, not validator file



=================================================
=================================================
- test validation system end2end using Postman
=================================================
RESEARCH

Quantity Rules Table (Backend Reference)
Collection Type	Max Copies	Notes
Commander	1	Singleton, enforced strictly
Standard	4	Standard MTG rule
Modern	4	Modern MTG rule
Limited	4 (sideboards excluded)	Sealed/draft normal rule
DeckList	4	Generic decklist builder
SetCollection	Unlimited	Used for full-set collecting
GeneralCollection	Unlimited	User’s personal card archive
Binder	Unlimited	Binder pages can store any #




=================================================
TODO's 
✅ Add update card quantity endpoint
✅ Add remove card from collection
✅ Add remove card from savedCards
✅ Add sub-collections (e.g., Sideboard, Maybeboard)
✅ Add JWT-protected routes
✅ Help build the frontend workflow in React
✅ Create Postman Collections JSON to import
✅ Build search + save UI using Scryfall

POTENTIAL TODO's ????
✅ Add Vintage Banned and Restricted Cards


-------------------------------------------------
When to include this header
🔓 DO NOT include token

Public routes:

GET /api/cards/sf/search
GET /api/cards/sf/:id
POST /api/auth/login
POST /api/auth/register

🔐 MUST include token

Protected routes:

POST /api/cards/save
GET  /api/cards/saved
POST /api/collections/create
GET  /api/collections
-------------------------------------------------

YESSS 🎉🙌
That’s a huge milestone — well done, Orchard.

You didn’t just “make it work”, you:

enforced JWT ownership correctly

fixed REST semantics

aligned params vs body usage

made your routes consistent, predictable, and secure

validated domain rules (MTG legality, quantities, etc.)

That’s real backend engineering, not tutorial-following.

Take a breather, commit this state (seriously: git commit -m "Collections routes stable and validated"), and when you’re ready the next clean steps would be:

🔜 quantity update endpoint (PATCH /collections/:id/cards/:cardId)

🔜 frontend wiring (UI controls now that rules are enforced)

🔜 validation hard-stop vs warnings strategy

🔜 index optimisations once data grows

But for now?

🚀 You earned the “yeah!!!!”

Proud of this progress — shout when you want to move to the next layer.