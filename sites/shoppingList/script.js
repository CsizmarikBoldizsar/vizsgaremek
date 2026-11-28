function indexOf(array, element) {
	let _counter = 0;
	for (const e of array) {
		if (e == element)
			return _counter;
		_counter++;
	}
	return -1;
}

function NEW(type, params) {
	const element = document.createElement(type);
	element.id = params?.id ?? "";
	element.classList = params?.class ?? "";
	if (params?.text != undefined)
		element.appendChild(TEXT(params.text));
	return element;
}

function TEXT(string) {
	return document.createTextNode(string);
}


let dataList;
function Save() {
	localStorage.setItem("save", JSON.stringify(dataList));
}

function Load() {
	dataList = JSON.parse(localStorage.getItem("save") ?? "[]");
}

function toggleBought(obj){

	dataList.forEach(g=>{
		if (g.group == obj._group){
			g.items[indexOf(obj._parent._element.childNodes , obj._element)-1].bought = !g.items[indexOf(obj._parent._element.childNodes , obj._element)-1].bought
		}
	})
	obj._element.classList.toggle("bought")

	Save()
}

function removeItem(obj) {
	
	dataList.forEach(g=>{
		if (g.group == obj._group){
			g.items.splice(indexOf(obj._parent._element.childNodes , obj._element)-1, 1);
		}
		if (g.items.length == 0) {
			dataList.splice(indexOf(dataList, g), 1);
			obj._parent._element.remove()
		}
	})
	obj._element.remove()

	Save()
}

function newItem(name, extra, amount, bought = false) {
	const id = name.substring(0, 5) + Math.round(Math.random() * 10000);
	return { id: id, name: name, extra: extra, amount: amount, bought: bought };
}

const elementList = document.getElementById("list") ?? NEW("div");



function Draw() {
	Save();
	elementList.innerHTML = "";
	
	dataList.forEach(groupD => {
		const groupE = _fromObj(_parse(`
				ul / class:group />
					div / class: title / #click : ()=>{this._element.parentElement.classList.toggle("closed")} />
						"${groupD.group}/>
					<
					${groupD.items.map((itemD,i)=>{
						return `
							li / class: element ${itemD.bought ? "bought" : ""} / _group : ${groupD.group} / #click : () => { toggleBought(this) } />
								span / class: amount/> 
									"${itemD.amount}/>
								<
								span / class: name/>
									"${itemD.name}/>
								<
								span / class: extra/>
									"${itemD.extra}/>
								<
								div / class: delete / #click : () => { removeItem(this._parent) } /> "🗑️/> <
							<
					`}).join("")}
				<
			`))
		
		elementList.appendChild(groupE);
	});
}

const addBtn = _id("addBtn");
const amountI = _id("amount");
const nameI = _id("name");
const extraI = _id("extra");
const groupI = _id("group");

addBtn.onclick = () => {
	const obj = newItem(nameI.value, extraI.value, Number(amountI.value));
	let a = false;
	for (const group of dataList) {
		if (group.group == groupI.value) {
			group.items.push(obj);
			Draw();
			return;
		}
	}
	dataList.push({ group: groupI.value, items: [obj] });
	Draw();
};
Load();
Draw();
