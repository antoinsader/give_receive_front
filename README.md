# Thanks for previewing this!

Hi, 


To clone the project please use:

    git clone https://gitlab.com/antoin.sader/givereceive_front.git

Right now, the branch master is connected to the api. The API offline and online are connected to the prod data. So please do not test on this data unless you are sure you are connecting the test API which is connected to the test database.

# Configurations:
api.config.js, next.config.js
!!! both those files in the root folder contains configurations for connecting to the api:
		

    export  const ONLINE = true;

!!!! This is so important, in the local environment make sure this variable in both files is false 
before pushing to the repository PLEASE MAKE SURE TO RETURN IT TRUE.

api.config.js have some static arrays that we are planning to make them dynamic.

api.config.js and next.config.js have the API_URL. So please make sure to not code the api url in code. Instead, import it from here.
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
	

 - Original: the original data that will not be filtered
 - showData: the data that will be filtered 
 - deleteItem: is a function that is triggered when user delete a service. 

