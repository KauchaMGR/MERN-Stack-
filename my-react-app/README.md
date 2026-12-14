# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.


## async and await 
aync : declares a function that eventually returns a promise 
 - promise: is an object that  represents a result of an eventually happening events \
 - await : it waits for the promises to settle before running to the next js operations. aslo it  dose not freeze the browser entirely instead it pauses the execution of the async operration while at that  mean time other js operations can be executed.

 ## laoding , error state:
 - loading : this state  is used to display that some define actions are  being processed for eg : fetching the data from the api, 
 - error: while this state can be used to  display the errors occored during the execution when it fails : with proper reasons :

 ## try , catch and finaally block:
 - In try block we write the codes that can producce an error , 

 - In catch block we define code such that it displays the thrown eror  by the catch block,

 - in case of finally block : we define or generaaly add the laoding state false as it is the final state of code.

  ## Local storage and the Enviromental variable:
  - local storage: its a browsers feature that allows us to store the in formations in the users computer:
  - Enviromental variables: is used  to store the configirations values such as  backemd api urls.
  
  ### local storage vs react state :
- in react state the data stored can be refreshed out when we cahnge it  or close the browser, but in case of the local storage we can store the data no matter the state chages or the our browser is closed  or refreshed.

#### Basic methods :
- loacalStorage.getItem("key- attribute"): it retrives the data frome the localStorage.
- localStorage.setItem('key','data'): the data is stored  under that given key .
- localStorage.clear(): it clears all the data in the localStorage.

- the data in the local storage are stored as the json string so we cannot directly retrive or post the data thats why we need some methods to match the format.
 - jSON.Stringify(): it convets the js onject to a string such that it matches the format of the local storage, ans is used when we save the data in  the local storage
 - JSON.parse(): it converts  back the JSON strings in to js object ie used while fetching data from  the local storage

- Though it acts as the storage  but  it cannot used as the data base , we should not add or  store the sensitive crendentials data to the local storage 


### Enviromental variable
- we create a file name .env where we put the all the connections port oe we can say that consfigurations values , 
the main purpose of creating is that we use these consfigurations data at multiple compoenets in  the preoject while they  gets changes afetr the project is in production and now manually chaning them in each and every file can be some headache so by creating somme variables that start with VITE_ in react we can  eaSily manipulate them .


## Tailwind CSS
- text-red-500: red color text
- text-3xl: text weight 
- px py : padding at x and y
- mt mb m : margins adding
- bg-red-500: reg  bg color with the 500 opacity
- rounded-lg-md-full : rounded border

### flex properties
- flex flex-row: align the items in row and aslo that col inverse
- justify-start,-center,-end: aligns the items in main axis and the jsutify-between helps to add the equal gap betn elements
- item-start,-center,-end: these are aslo same jsut it does in the vertical axis.  means in cross axis,
- gap allows to add the gap betn elements: like gap-4 etc


### grid css
- it is used to align items in the grid 
- grid grid-cols-2: create 2 coln in the grid 
- grid-rows-3: creates 3 rows in the grid
- insdie the grid layouts we can set the boxes such that : an item can span to the other columns : ie col-sapn- 3: means can span upto 3 cols 

- responsive layout using the grid ie: grid grid-col-1 sm:grid-col-2 lg:grid-col-3 // this lets the layout to cahange according to the screen size ie mobile , laptop , tablets etc

## Positioning  classes
- Absolute
- Relative
- fixed
- static
- sticky

### some position offset
- top-0
- top-4
- button-4, right-4 . left-4: here 1 number represents the  4 px
- inset-0: all four sides 0

to  implement this position fixnig : we  have to  make the parent relative and the children absolute.
### z index :
 it represents or determine  which element in stack appears above another, ie higher value of the z- index comes at the top, eg : z-50 , z-30 etc.

## Tailwind css v4 break down
- sm: (640px) large mobile
- md: (768px)  tablets
- lg: (1024px) laptop
- xl: (1280px) Desktop
- 2Xl: (1536px) large desktops

hidden attribute helps to hide the elements

## interactive styles in css
- Hover EFFects: hover: bg-red-500 (while hover)
- Focus Effects: focus:outline-none,ring-2,bordee-red-500 etc it works in the input feilds
- Active Effects: active: and some css , works when some activity like pressing or clicking happens in the elemets
- disabled effects: some  times the  buttions must be disable like  while submiting the froms eg disabled:opacity:50  etc