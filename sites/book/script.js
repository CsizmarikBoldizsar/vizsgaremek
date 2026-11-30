


const nums = [{num:1},{num:2},{num:3},{num:4},{num:5}]





let params = {}

const obj = _parse(`

	div / *backgroundColor:"blue" / class:hello />

		button / id : submitBtn / #click : ()=>{console.log(++this._counter)} / _counter:0 / class: idk />
			"Click to Submit!/>
		</

		${nums.map(x=>{ params[x.num] = x; return `p/ ?_object:${x.num} / #click :()=>{console.log(this._object)} /> "${x.num}/> </`}).join("")}
	</

`,params)

	//obj.style.backgroundColor = "blue"

_add(root,obj)	

console.log(obj);
