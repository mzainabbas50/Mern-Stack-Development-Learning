console.log("This Tutorial is about Javascript DOM - Children, Parent and Sibling Nodes etc");

/* How to Access child nodes */
console.log("      Child Node Access       ");

console.log(document.body);
console.log(document.body.childNodes);
console.log(document.body.childNodes[0]);
console.log(document.body.childNodes[1]);
console.log(document.body.childNodes[1].childNodes);
let cont = document.body.childNodes[1];
console.log(cont.firstChild);
console.log(cont.lastChild);
console.log(cont.firstElementChild); //first child jo element hai. 
// Analogy: there are 4 children in a family son daughter daughter son in this order you called "firstchild" son comes but when you called "firstFemalechild" then daughter comes similarly when you called "firstElementChild" then first element comes.
cont.firstElementChild.style.backgroundColor = "Blue";
console.log(cont.lastElementChild);
cont.lastElementChild.style.backgroundColor = "Red";
console.log(document.body.firstElementChild.children); //will get all HTML childrens if use .children
console.log(document.body.firstElementChild.children[0]);
console.log(document.body.firstElementChild.children[1]);
console.log(document.body.firstElementChild.children[2]);
console.log(document.body.firstElementChild.children[3]);
console.log(document.body.firstElementChild.children[4]);


/* How to Access Parent nodes */
console.log("      Parent Node Access       ");
console.log(cont.childNodes[3]);
console.log(cont.childNodes[3].parentElement);
console.log(cont.childNodes[3].parentNode);
alert(document.documentElement.parentNode); //Output : Document
alert(document.documentElement.parentElement); // null

/* How to Access sibling notes */

console.log("       Sibling Node Access     ");
//jinke parent same hotay hain unhain sibling kehte hain
console.log(document.body.childNodes[1].children[3].nextElementSibling); //means box4 ka next sibling box5 howa
console.log(document.body.childNodes[1].children[3].previousElementSibling); //means box4 ka previous sibling box3 howa
console.log(document.body.childNodes[1].children[3].previousSibling); // mean previous sbling tou text node hai



/*            table links           */
console.log("         table links         ")
let table = document.body.children[1];  

console.log(table.rows);          // all tr
console.log(table.caption);       // caption
console.log(table.tHead);         // thead
console.log(table.tFoot);         // tfoot
console.log(table.tBodies);       // all tbody
/* ------------------ */
let tbody = table.tBodies[0];
console.log(tbody.rows);   // rows inside tbody

/* ------------------ */
let tr = table.rows[0];
console.log(tr.cells);   // cells inside row
console.log(tr.sectionRowIndex); // index inside tbody
console.log(tr.rowIndex);   // index inside entire table

/* ------------------ */
let td = tr.cells[0];
console.log(td.cellIndex);  // index of the cell inside the row


/*          TypeOF Document             */

console.log(typeof document); // Output: object

/*               TypeOf Window              */
console.log(typeof window);   // Output: object


