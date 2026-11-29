/*
function _new(type, params, events) {
	const element = document.createElement(type);
	if (params?.id) element.id = params.id;
	if (params?.class) element.classList = params.class;
	if (params?.value) element.value = params.value;
	if (params?.type) element.type = params.type;
	if (params?.for) element.for = params.for;
	if (params?.text) element.appendChild(_text(params.text));

	if (params?.children) {
		params.children.forEach(child => {
			_add(element, child)
		});
	}

	if (events) {
		events.forEach(e => {
			element.addEventListener(e.type, e.event)
		})
	}

	return element;
}*/


//Returns index of item in array
function _indexOf(item,array) {
	let _counter = 0;
	for (const i of array) {
		if (i == item)
			return _counter;
		_counter++;
	}
	return -1;
}

class List {
	constructor(_items) {
		this.items = _items ?? []
	}
	Add(item) {
		this.items.push(item)
	}
	Count() {
		return this.items.length
	}
	Last() {
		return this.items[this.Count() - 1]
	}
	First() {
		return this.items[0]
	}
	Pop() {
		this.items.pop()
	}
}

// Returns element with matching id
function _id(id){
	return document.getElementById(id)
}

/* Creates DOM elements from objects

_fromObj({
	_name : "button",
	id : "submitBtn",
	_counter : 0,

	_children : [{ name : "textnode", text: "Click to Submit!" }],
	_events : [{ click : ()=>{console.log("button clicked " + _counter + " times ") }],
})

*/
function _fromObj(obj) {
	if (obj._name == "textnode") {
		return document.createTextNode(obj._text);
	}


	const element = document.createElement(obj._name);
	for (const key in obj) {
		if (key[0] == "_") continue

		if (key[0] == _styleIndicator){
			eval(`element.style.${key.slice(1,key.length)} = ${obj[key]}`)
			continue
		}

		element[key] = obj[key]
	}

	if (obj._children) {
		obj._children.forEach(child => {
			_add(element, _fromObj(child))
		})
	}

	if (obj._events) {
		obj._events.forEach(event => {
			element.addEventListener(event.type,event.event)
		})
	}
	obj._element = element;
	return element;
}

function _remove(item,array){
	return array.splice(_indexOf(item,array),1)
}

function _count(match,string){
	let counter = 0

	for (let i = 0; i < string.length; i++) {
		if (string.substring(i,i+match.length) == match) counter++
	}
	return counter
}

function _add(parent, child) {
	parent.appendChild(child)
}

function _text(string) {
	return document.createTextNode(string);
}

const _selfClosingElements = ["textnode", "input", "img"]
const _elementSeperator = "/>"
const _elementClosing = "</"
const _propertySeperator = "/"
const _propertyKeySeperator = ":"
const _textNodeIndicator = `"`
const _eventIndicator = "#"
const _parameterIndicator = "?"
const _styleIndicator = "*"
/* Creates objects from string: 
_parse(`

	elementName / property : value / _objProperty : value / ?param : paramId / #eventType : event /> 
		"text />
	<

`,{paramId : param},reurnObject = bool)


_parse(`

	button / id : submitBtn / _counter = 0 / ?_objectRef : A / #click : ()=>{console.log("button clicked " + this._counter + " times "); console.log(this._objRef)} />
		"Click to Submit! />
	<

`,{A : object})

*/
function _parse(string,params,returnObj = false) {
	string = string.replace(/[\n\r\t]/gm, "");
	let indent = 0;
	let objects = []
	let stack = new List()


	for (const line of string.split(_elementSeperator)) {

		indent -= _count(_elementClosing,line)
		let l = line.replaceAll(_elementClosing, "").trim()

		if (l=="") continue

		let obj = {}
		if (l[0] == (_textNodeIndicator)) {
			obj = { _name: "textnode", _indent: indent, _element:null, _parent: null, _text: l.slice(1, l.length) } //TextNode
		}
		else {
			l.split(_propertySeperator).forEach((e, i) => {
				if (i == 0) {
					obj = { _name: e.trim(), _indent: indent, _element:null, _children: [], _parent: null, _events: [] } //Element
				}
				else {
					const sp = e.split(_propertyKeySeperator)
					sp[0] = sp[0].trim()
					sp[1] = sp[1].trim()

					if (sp[0][0] == _eventIndicator){
						obj._events.push({type:sp[0].replace(_eventIndicator,""),event:eval(sp[1].replaceAll("this","obj"))})
					}
					else if (sp[0][0] == _parameterIndicator){
						sp[0] = sp[0].replace(_parameterIndicator,"")
						obj[sp[0]] = params[sp[1]]
					}
					else{
						sp[0] = sp[0].replace("class","classList")
						obj[sp[0]] = sp[1]
					}
				
				}
			})
		}

		objects.push(obj)

		if (stack.Last() && stack.Last()._indent < obj._indent) {
			stack.Last()._children.push(obj)
			obj._parent = stack.Last()
			stack.Add(obj)
		}
		else {

			while (stack.Last() && stack.Last()._indent >= obj._indent) {
				stack.Pop()
			}
			if (stack.Last() && stack.Last()._indent < obj._indent) {
				stack.Last()._children.push(obj)
				obj._parent = stack.Last()
			}
			
			stack.Add(obj)
		}


		if (!_selfClosingElements.includes(obj._name)) indent++
		
	}


	let base = stack.First()
	
	if (returnObj) return (base)
	 return _fromObj(base)
}