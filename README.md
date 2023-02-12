# Don't test on Prod Data
# لا تجربو عالبيانات الموجودة
# Thanks for previewing this!

Hi, 


To clone the project please use:

    git clone -b pre-testing https://gitlab.com/antoin.sader/givereceive_front.git

Please make sure to clone from pre-testing and read the README on the pre-testing branch, after you commit to the testing. Tony Sader will see the changes and deploy it to the master.
PLEASE DO NOT CLONE, PUSH OR PULL TO/FROM THE MASTER.
If you have any question about this, please ask @Emil, @Shawky or @Tony

## SETUP: 

    npm install 


## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `pages/index.js`. The page auto-updates as you edit the file.

#Common error 
If you have an issue showing the following: 
`'NODE_ENV' is not recognized as an internal or external command,`
Please install win-node-env
`npm install -g win-node-env`


## Testing Deployment
When you push your code to the `testing` or `pre-testing` it will be atuomatically deployed to the following URLs respectively `https://givereceivetest.onrender.com` `https://givereceive-beta.onrender.com` Also you can make a PR to the `pre-testing` branch your app will be deployed `https://givereceive-beta-pr-[pr-number].onrender.com`

    git clone -b pre-testing https://gitlab.com/antoin.sader/givereceive_front.git

Please make sure to clone from pre-testing and read the README on the pre-testing branch, after you commit to the testing. Tony Sader will see the changes and deploy it to the master.
PLEASE DO NOT CLONE, PUSH OR PULL TO/FROM THE MASTER.
If you have any question about this, please ask @Emil, @Shawky or @Tony


# Pages

**index.js:** 
---------This is the main page of the website.
----------------
    <div  className="scroll-down-arrow-container">
    	<FaArrowDown  className="scroll-down-arrow"  />
    </div>
   can be removed if we don't want the arrow.
 
 -----------------

    <Header  />
   Is a component that contains the title and description of the website.
   
   ------------------
   

The background is set here:

    <div  className="homeRoot"  style={{ backgroundImage: "url('bg.webp')" }}>
-----

    <Suggestions  />
   Is a component that shows the quick search options which can be clicked and move to one of the pages give/receive
The suggestions are now in api.config.js



**give.js, receive:** 
---------Those pages are so simillar.
---
The comments in receive.js explaining the code.

-----

    <AddPanel  />
This component shows the "insertion" form with the search panel inside it.

----

    <Cards
    original={original}
    deleteItem={deleteItem}
    title="طلبات من محتاجين للمساعدة"
    showData={showData}
    setShowData={setShowData}
    center
    />

The cards component is showing the data in the form of cards. 
We are passing:
	
## Testing Deployment
When you push your code to the `testing` or `pre-testing` it will be atuomatically deployed to the following URLs respectively `https://givereceivetest.onrender.com` `https://givereceive-beta.onrender.com` Also you can make a PR to the `pre-testing` branch your app will be deployed `https://givereceive-beta-pr-[pr-number].onrender.com`


 - Original: the original data that will not be filtered
 - showData: the data that will be filtered 
 - deleteItem: is a function that is triggered when user delete a service. 

## If you have any problems
Please do not hesitate to contact @Emile, @Shawky or @TonySader
