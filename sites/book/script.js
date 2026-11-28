


const nums = [1,2,3,4,5,6]







const obj = _parse(`

	div />

		button / id : submitBtn / #click : ()=>{console.log(++this._counter)} / _counter:0 / class: idk />
			"Click to Submit!/>
		<
		${nums.map(x=>{
	return `p/> "${x}/> <`
}).join("")}
	<

`)

_add(root,_fromObj(obj))	

console.log(obj);
