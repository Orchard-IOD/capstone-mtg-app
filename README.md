<!-- Raw un edited thus far ... just notes -->

User
 ├─ savedCards → [SavedCard]
 └─ collections → [Collection]
        ├─ cards → [SavedCard]
        └─ subCollections → [Collection]

- A user can save individual cards in savedCards for general quick access.
- Collections are more structured: decks, set collections, custom folders.
- Sub-collections allow decks to have sideboards or subfolders.

SavedCard Model
    - Represents individual Magic cards saved by a user.