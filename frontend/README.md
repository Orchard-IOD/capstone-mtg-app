# React + Vite

This is the Frontend of the application 

npm run dev will run the react vite server at localhost:5173

It is a simple wireframe of the Backend development
that allows users to 
 - search for MTG cards using the Scryfall API when not logged in
 - search and save cards to a users vault when logged in.
 - having a users vault allows a lower rate limit to the Scryfall API 
 - use the cards saved to their vault to populate collections.
 - the collections part is scalable to incorporate the many types of MTG collections that exist.

Users can:
- save cards
- delete cards
- create collections
- adjust card quantities per collection
- validate their collections based on the rules applied by the MTG game
- delete collections

User Notes:
- by clicking the returned card from a search will save it to either the Vault or a specific collection depending on location of the search functionality
- to validate collections click validate btn
    - Standard: max of 4 copies
    - Commander: a commander must be set (a commander must be a Legendary Creature)
