# Thanks for previewing this!

Hi, 


To clone the project please use:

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
	

 - Original: the original data that will not be filtered
 - showData: the data that will be filtered 
 - deleteItem: is a function that is triggered when user delete a service. 

