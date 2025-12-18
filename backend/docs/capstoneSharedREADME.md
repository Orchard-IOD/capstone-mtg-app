=================================================
=================================================
🔹🔹🔹🔹🔹 BACKEND POSTMAN TESTS  🔹🔹🔹🔹🔹
=================================================
BASE ROUTE: http://localhost:8080
=================================================


=================================================
🔹🔹🔹 AUTH - register and login user  🔹🔹🔹🔹
=================================================
ROUTE /api/auth
=================================================
🔹REGISTER USER🔹               - working ✓
=================================================
🔹ROUTE POST /register 

🔹BODY
    {
    "userName": "orchard",
    "email": "orchard@example.com",
    "password": "hpw123"
    }

🔹PAYLOAD 
{
    "user": {
        "userName": "orchard",
        "email": "orchard@example.com",
        "password": "$2b$10$shLw10nc8Gasjh6V7EzQn.yGiulU/Tk.LuoP8cv5usZY/U3FWWJ9G",
        "savedCards": [],
        "collections": [],
        "_id": "6940c7508223c5911f71762f",
        "createdAt": "2025-12-16T02:43:28.574Z",
        "updatedAt": "2025-12-16T02:43:28.574Z",
        "__v": 0
    }
}

=================================================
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
🔹🔹🔹🔹🔹🔹🔹 CARDS API 🔹🔹🔹🔹🔹🔹🔹🔹
=================================================
ROUTE /api/cards
=================================================
🔹🔹🔹SEARCH CARD USING SCRYFALL API 🔹🔹🔹🔹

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
🔹🔹🔹SAVE CARD🔹🔹🔹 - working ✓
=================================================
🔹ROUTE POST /api/cards/save 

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
TEST - duplicate save
  no duplicate saved

================================================
🔹🔹🔹DELETE SAVED CARD🔹🔹🔹 - working ✓
=================================================
🔹ROUTE DELETE /api/cards/delete 
- use scryfallId not mongodb _id

🔹BODY
{
  "userId": {{userId}},
  "scryfallId": "9766a427-2bb3-4028-a502-d1194cdc93aa"
}

🔹PAYLOAD
{"message":"Card deleted successfully","card":{ ... "scryfallId":"9766a427-2bb3-4028-a502-d1194cdc93aa","name":"Battle Cry Goblin", ...}}

=================================================
🔹🔹🔹GET ALL SAVED CARDs FOR A USER🔹🔹🔹 
=================================================
🔹ROUTE  GET /api/cards/saved        working ✓
- user id token passed through headers JWT

🔹PAYLOAD
[{...card}, {...card}, ...]


=================================================
=================================================
🔹🔹 COLLECTION - a place to collect cards 🔹🔹
=================================================
Colection types:
  - Binder,
  - Commander,
  - DeckList,
  - GeneralCollection,
  - Limited,
  - Modern,
  - SetCollection,
  - Standard",
  - Pauper: - {"error":"Failed to create collection"}
Refer to collection validators below
=================================================
🔹ROUTE /api/collections
=================================================
🔹🔹🔹CREATE COLLECTION🔹🔹🔹 
=================================================
🔹CREATE EMPTY COLLECTION🔹       - working ✓
=================================================
🔹ROUTE POST /api/collections/create🔹 
- use mongodb id for user 
- initial collection creation without 
    - cards
    - validations

🔹BODY
- create collection for all types
{
  "userId": "{{userId}}",
  "name": "First Standard Deck",
  "type": "Standard"
}

🔹PAYLOAD
{
    "collection": {
        "name": "FIrst Standard Deck",
        "type": "Standard",
        "userId": "693e0c5af32668d2c6766582",
        "cards": [],
        "subCollections": [],
        "_id": "693e2fa6d1c81df56e87fb2c",
        "createdAt": "2025-12-14T02:52:58.472Z",
        "__v": 0
    }
}

=================================================
🔹🔹CREATE COLLECTION WITH CARDS🔹🔹 - working ✓
=================================================
🔹ROUTE POST /api/collections/🔹

🔹BODY
- use mongoDB ids 
{
  "userId": "{{userId}}",
  "name": "Standard Deck created wt cards",
  "type": "Standard",
  "cards": [
    {
      "card": "6940cbb88223c5911f717642",
      "quantity": 2 <-------------------------
    }
  ]
}

🔹PAYLOAD
{
  "collection": {
      "name": "Second Standard Deck",
      "type": "Standard",
      "userId": "6940c7508223c5911f71762f",
      "cards": [
          {
              "card": "6940cbb88223c5911f717642",
              "quantity": 1, <-------------------------
              "_id": "6940cfd30372f8b3e8509238"
          }
      ],
      "subCollections": [],
      "_id": "6940cfd30372f8b3e8509237",
      "createdAt": "2025-12-16T03:19:47.655Z",
      "__v": 0
  }
}

=================================================
🔹ADD CARD TO COLLECTION🔹      - working ✓
=================================================
🔹ROUTE POST /api/collections/:collectionId/add-card

🔹BODY
- use mongoDB ids 
- use collection mdb ids 
{
  "cardId": "6940cbb88223c5911f717642",
  "quantity": 2  <-------------------------
}

🔹PAYLOAD
{
    "message": "Card added successfully",
    "collection": {
        "_id": "6940cd748223c5911f717650",
        "name": "First Standard Deck",
        "type": "Standard",
        "userId": "6940c7508223c5911f71762f",
        "cards": [
            {
                "card": {
                    "purchaseUris": {...},
                    "_id": "6940cbb88223c5911f717642",
                    "userId": "6940c7508223c5911f71762f",
                    "scryfallId": "bc5ee537-52e1-474a-9326-dfacc2a758ab",
                    "name": "Honored Dreyleader",
                    ...
                },
                "quantity": 1, <-------------------------
                "_id": "6940d3100372f8b3e850923e"
            }
        ],
        "subCollections": [],
        ...
      },
    "warnings": [
        "Standard decks must contain at least 60 cards."
    ]
}
// there is a sub document _id per card/subColl

=================================================
🔹DELETE CARD FROM COLLECTION🔹   - working ✓
=================================================
DELETE /api/collections/:collId/remove-card/:cardId

🔹PAYLOAD
{
    "message": "Card removed",
    "collection": {
        "_id": "69407d040591e6b9ef560c20",
        "name": "Second Standard Deck",
        "type": "Standard",
        "userId": "693f8122fa856235661df5d8",
        "cards": [],
        "subCollections": [],
        "createdAt": "2025-12-15T21:26:28.517Z",
        "__v": 2
    },
    "warnings": [
        "Standard decks must contain at least 60 cards."
    ]
}

=================================================
🔹GET ALL USER COLLECTIONS🔹      - working ✓
=================================================
🔹ROUTE GET /api/collections/user

🔹PAYLOAD
[{ ... }, { ... } ...]

=================================================
🔹GET ONE COLLECTION🔹            - working ✓
=================================================
🔹ROUTE GET /api/collections/:id

🔹PAYLOAD
{
    "_id": "69407d040591e6b9ef560c20",
    "name": "Second Standard Deck",
    "type": "Standard",
    "userId": "693f8122fa856235661df5d8",
    "cards": [
        {
            "card": {
                "purchaseUris": { ... },
                "_id": "694081220591e6b9ef560c32",
                "userId": "693f8122fa856235661df5d8",
                "scryfallId": "90873995-876f-4e89-8bc7-41a74f4d931f",
                "name": "Seasoned Warrenguard",
                ...
            },
            "quantity": 1,
            "_id": "694082610591e6b9ef560c39"
        }
    ],
    "subCollections": [],
    "createdAt": "2025-12-15T21:26:28.517Z",
    "__v": 1
}

=================================================
🔹DELETE A COLLECTION🔹          - working ✓
=================================================
🔹ROUTE DELETE /api/collections/:id

🔹PAYLOAD
{
    "message": "Collection \"Third Standard Deck\" deleted",
    "collectionId": "69407e870591e6b9ef560c2c"
}

=================================================
🔹VALIDATE A COLLECTION🔹        - working ✓
=================================================
🔹ROUTE POST /api/collections/:id/validate

PAYLOAD
{
    "errors": [
        "\"Llanowar Elves\" is not from a Standard legal set."
    ],
    "warnings": [
        "Standard decks must contain at least 60 cards."
    ]
}
===================================================


===================================================
===================================================
🔹COLLECTION VALIDATORS🔹
===================================================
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
      validateStandardMaxCopies.js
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

If any errors exist:
- collection must NOT save
- quantity update must rollback
- add-card must fail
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
- user is informed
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
- primary stress test for your validators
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
TESTS
- STANDARD DECK TESTS
- COMMANDER DECK TESTS

=================================================
=================================================
🔹🔹🔹🔹STANDARD COLLECTION VALIDATION🔹🔹🔹🔹
=================================================
TEST 1 — Create an empty Standard collection
=================================================
🔹ROUTE POST /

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
TEST 2 — Add a Standard-legal card
=================================================
ROUTE POST
/{{STD_COLLECTION_ID}}/add-card/{{LEGAL_CARD_ID}}

BODY - no body

PAYLOAD
{
    "message": "Card added successfully",
    "collection": {
        "_id": "6941f0bc1dbf9a8bff0ad28e",
        "name": "Standard Test Deck",
        "type": "Standard",
        "userId": "6940c7508223c5911f71762f",
        "cards": [
            {
                "card": {
                    ...
                    "_id": "6940cbb88223c5911f717642",
                    "userId": "6940c7508223c5911f71762f",
                    "scryfallId": "bc5ee537-52e1-474a-9326-dfacc2a758ab",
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
TEST 3 — Validate clean Standard deck
=================================================
ROUTE  POST  /{{collectionId}}/validate

BODY - no body

PAYLOAD
{
    "errors": [],
    "warnings": [
        "Standard decks must contain at least 60 cards."
    ]
}

=================================================
TEST 4 — Add card from NON-Standard set - error
=================================================
ROUTE POST
/{{STD_COLLECTION_ID}}/add-card/{{STD_NON_LEGAL_CARD_ID}}

BODY - no body

PAYLOAD   400 Bad Request - card not saved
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
TEST 5 — Add an existing card again
=================================================
ROUTE POST
/{{STD_COLLECTION_ID}}/add-card/{{LEGAL_CARD_ID}}

BODY - no body

PAYLOAD    400 Bad Request - does not save quantity = 1
{
    "errors": [
        "Card already exists in collection. Use PATCH /quantity to adjust."
    ]
}

=================================================
TEST 6 — Increase quantity of existing card 
=================================================
ROUTE PATCH 
/{{collectionId}}/update-card/{{addedCardId}}/quantity

BODY
{
  "quantity": 3
}

PAYLOAD
{
    "message": "Quantity updated",
    "card": {
        "id": "6940cbb88223c5911f717642",
        "name": "Honored Dreyleader",
        "quantity": 4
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
                "quantity": 4,
                "_id": "6941f32a1dbf9a8bff0ad294"
            }
        ],
        "subCollections": [],
       ...
    }
}

=================================================
TEST 7 — Exceed quantity of existing card 
=================================================
ROUTE PATCH 
/{{collectionId}}/update-card/{{addedCardId}}/quantity

BODY
{
  "quantity": 10
}

PAYLOAD
{
    "message": "Quantity updated",
    "card": {
        "id": "6940cbb88223c5911f717642",
        "name": "Honored Dreyleader",
        "quantity": 4
    },
    "warnings": [
        {
            "card": "Honored Dreyleader",
            "quantity": 14,
            "max": 4,
            "message": "Quantity exceeds max allowed for Standard"
        },
        "Standard decks must contain at least 60 cards.",
        {
            "code": "MAX_COPIES_EXCEEDED",
            "cardId": ... ,
            "allowed": 4,
            "actual": 14,
            "collectionType": "Standard",
            "message": "Quantity exceeds max allowed for Standard. Trimmed to 4."
        }]
}

=================================================
TEST 8 — Remove card from collection 
=================================================
ROUTE   DELETE
/{{STD_COLLECTION_ID}}/remove-card/{{LEGAL_CARD_ID}}

PAYLOAD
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
🔹🔹🔹 COMMANDER COLLECTION VALIDATION🔹🔹🔹🔹
=================================================
TEST 1 — Create an empty Commander collection
=================================================
🔹ROUTE POST /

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
        "userId": "6940c7508223c5911f71762f",
        "cards": [],
        "commander": null,
        "subCollections": [],
        "_id": "694235483460c8d32c5135f8",
        "createdAt": "2025-12-17T04:44:56.623Z",
        "__v": 0
    }
}

=================================================
TEST 2 — Add a Commander-legal card
=================================================
ROUTE POST
/{{CMD_COLLECTION_ID}}/add-card/{{LEGAL_CARD_ID}}

BODY - no body

PAYLOAD - allowed to save a non legendary card 
{
    "message": "Card added successfully",
    "card": {
        "name": "Honored Dreyleader",
        "quantity": 1
    },
    "collection": {
        "_id": "694235483460c8d32c5135f8",
        "name": "Commander Test Deck",
        "type": "Commander",
        "userId": "6940c7508223c5911f71762f",
        "cards": [
            {
                "card": {
                    ...
                    "name": "Honored Dreyleader",
                    "typeLine": "Creature — Squirrel Warrior", 
                },
                "quantity": 1,
                "_id": "694237205d515858d5784b7a"
            }
        ],
        "commander": null, <----------------------------------------
        "subCollections": [],
       ...
    },
    "warnings": []
}
=================================================
TEST 3 — Add a commander to commander collection
=================================================
ROUTE POST
/{{CMD_COLLECTION_ID}}/add-card/{{COMMANDER_CARD}}

BODY - no body

PAYLOAD
{
    "message": "Card added successfully",
    "card": {
        "name": "Kaalia of the Vast",
        "quantity": 1
    },
    "collection": {
        "_id": "69420230fd39ec07fa906236",
        "name": "Commander Test Deck",
        "type": "Commander",
        "userId": "6940c7508223c5911f71762f",
        "cards": [
            { ... },
            {
                "card": {
                    ...
                    "name": "Kaalia of the Vast",
                    "manaCost": "{1}{R}{W}{B}",
                    "cmc": 4,
                    "typeLine": "Legendary Creature — Human Cleric", <-----------------
                    ...
                },
                "quantity": 1,
                "_id": "6942283ee31ec7839175c7f3"
            }
        ],
        "subCollections": [],
        ...
    },
    "warnings": []
}

=================================================
TEST 4 — Add an existing card again
=================================================
ROUTE POST
/{{CMD_COLLECTION_ID}}/add-card/{{LEGAL_CARD_ID}}

BODY - no body

PAYLOAD    400 Bad Request - does not save quantity still 1
{
    "errors": [
        "Card already exists in collection. 
        Use PATCH /quantity to adjust."
    ]
}

=================================================
TEST 5 — Set the commander using non leg crt crd
=================================================
ROUTE PATCH
/{{CMD_COLLECTION_ID}}/commander/{{LEGAL_CARD_ID}}

BODY - no body

PAYLOAD    200 OK
{
    "message": "Commander must be a legendary creature"
}

=================================================
TEST 6 — Set the commander using leg crt card
=================================================
ROUTE PATCH
/{{CMD_COLLECTION_ID}}/commander/{{COMMANDER_CARD}}

BODY - no body

PAYLOAD    200 OK
{
    "message": "Commander set successfully",
    "commander": {
        "id": "69420434fd39ec07fa906246",
        "name": "Kaalia of the Vast",
        "typeLine": "Legendary Creature — Human Cleric"
    },
    "collectionId": "694235483460c8d32c5135f8"
}

=================================================
TEST 7 — Validate collection
=================================================
ROUTE POST
/{{CMD_COLLECTION_ID}}/validate

BODY - no body

PAYLOAD   200 OK
{
    "message": "Collection is valid",
    "warnings": []
}


=================================================
TEST 8 — Increase quantity of existing card 
=================================================
ROUTE PATCH 
/{{CMD_COLLECTION_ID}}/update-card/{{LEGAL_CARD_ID}}/quantity

BODY
{
  "quantity": 3
}

PAYLOAD   400 BAD REQUEST   doesn't add to quantity stays at 
{
    "message": "Collection validation failed",
    "errors": [
        "\"Honored Dreyleader\" violates Commander singleton rule (found 3)."
    ]
}

=================================================
TEST 9 — Remove card from collection 
=================================================
ROUTE   DELETE
/{{STD_COLLECTION_ID}}/remove-card/{{LEGAL_CARD_ID}}

PAYLOAD  200 OK 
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
TEST 10 — Unset commander card 
=================================================
ROUTE   PATCH
{{BASE_URL}}/api/collections/{{CMD_COLLECTION_ID}}/unset-commander

PAYLOAD  200 OK 
{
    "message": "Commander unset successfully",
    "collectionId": "694235483460c8d32c5135f8"
}

