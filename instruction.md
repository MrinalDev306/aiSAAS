# Application name 
    The application name is CodeZero which is an AI SAAS, carrying all the AI tools for text, app
# Instructions 

Creating two folder front-end and the back-end, 

## Folder Structure 
        - aISAAS
        ├── backend
        ├── frontend
        │   ├── node_modules
        │   ├── public
        │   │   ├── assets
        │   │   └── components
        │   └── src
        │       ├── App.jsx
        │       ├── index.css
        │       └── main.jsx
        ├── .env
        ├── .gitignore
        ├── eslint.config.js
        ├── index.html
        ├── package-lock.json
        ├── package.json
        ├── README.md
        └── vite.config.js


## Front-end>> 
    <h3>handles the interface of the AI tools and the authorization</h3> 
## Back-end >> 
    <h3>Handles the Server component</h3>

# Front-end part 
    it contains folder structures like:- 


            ├── frontend
        │   ├── node_modules
        │   ├── public
        │   │       
        │   │   
        │   └── src
                ├── assets
                └── components
        │       ├── App.jsx
        │       ├── index.css
        │       └── main.jsx

    - Inside the src >> Source 
    - Assets contains the images and other sources 
        - It also contains assets.js from which we'll fetch all the images and the hardcoded values and text 
    
    - Component folder contains all the jsx components which will be reused whenever it needed 

    - pages folder contains all the pages redirected 

    - App.jsx is the render component where all the pages are been rendered 
    - index.css carries the tailwind library components 



## Funcitoning 
    creating a navbar to the home page and adding the authorization:

        - for the authorization using the Clerk Auth API
        - creating the interfaces  and connecting with backend 