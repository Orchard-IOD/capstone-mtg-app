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
🔹VALIDATION TESTING🔹
=================================================
TEST add non standard card to standard collection

ROUTE POST {{BASE_URL}}/api/collections/69407d040591e6b9ef560c20/add-card

BODY
{
    "cardId": "693fc2f1605d29e0dd67df9b" - Llanowar Elves
}

PAYLOAD - doesn't save card to collection - working ✓
{
    "message": "Collection validation failed",
    "errors": [
        "\"Llanowar Elves\" is not from a Standard legal set."
    ],
    "warnings": [
        "Standard decks must contain at least 60 cards."
    ]
}
-------------------------------------------------





