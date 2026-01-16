//Creating Hello World Using JavaScript
let body = document.querySelector("body");
let heading = document.createElement("h1");
heading.innerText = "Hello World from JavaScript !";
body.appendChild(heading);


//creating Hello World Using React
// const h1 = React.createElement("h1", {}, "Hello World from React !");
// let root = ReactDOM.createRoot(document.querySelector("#root"));
// root.render(h1);


//Creating Nested ELements in React
/*
<div id="Parent">
        <div id="Child">
            <h1>I'm a h1 tag</h1>
        </div>
    </div>
*/

// let parent = React.createElement("div", {id : "Parent"}, 
//     React.createElement("div", {id : "Child"}, 
//         React.createElement("h1", {}, "I'm a h1 tag")
// ))

// let root = ReactDOM.createRoot(document.querySelector("#root"));
//  root.render(parent);


//creating Sibling in React
/*
<div id="Parent">
    <div id="Child">
        <h1>I'm a h1 tag</h1>
        <h1>I'm a h2 tag</h1>
        <h3>I'm a h3 tag</h3>
    </div>
</div>
*/

// let parent = React.createElement("div", {id : "Parent"},
//     React.createElement("div", {id : "Child"},
//         [
//             React.createElement("h1", {}, "I'm a h1 tag"),
//             React.createElement("h2", {}, "I'm a h2 tag"),
//             React.createElement("h3", {}, "I'm a h3 tag"),
//         ]
//     )
// );

// let root = ReactDOM.createRoot(document.querySelector("#root"));
// root.render(parent);


//Creating Nested Children

/*
<div id="Parent">
    <div id="Child1">
        <h1>I'm a h1 tag</h1>
        <h2>I'm a h2 tag</h2>
    </div>
        <div id="Child2">
        <h1>I'm a h1 tag</h1>
        <h2>I'm a h2 tag</h2>
    </div>
</div>
*/


let parent = React.createElement("div", {id : "Parent"},
[
    React.createElement("div", {id : "Child1"},
        [
            React.createElement("h1", {}, "I'm a h1 tag"),
            React.createElement("h2", {}, "I'm a h2 tag")
        ]
    ),
    React.createElement("div", {id : "Child2"},
        [
            React.createElement("h1", {}, "I'm a h1 tag"),
            React.createElement("h2", {}, "I'm a h2 tag")
        ]
    )
]
);

let root = ReactDOM.createRoot(document.querySelector("#root"));
root.render(parent);