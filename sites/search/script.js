let results = [
	{
		id: 0,
		name: "Kakaós csiga",
		desc: "nagyon fincsi, nagyon kakaós csiga",
		images: [
			"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZf4_fCAz3jf5xw-M5e6T3XBIpM2O7RV7olBdzud2SZJnDMnzfyhqhItk&s=10",
			"https://rupanerkonyha.hu/wp-content/uploads/2017/10/DSC_0426k.jpg",
		],
		recipe:
		{
			steps: [
				{ name: "só", amount: "1 csipet", leírás: "add hozzá a sót" },
				{ name: "kakaó", amount: "2 ek", leírás: "tedd bele a kakaót" },
			],
			totalTime: "60 perc"
		}
	},
	{
		id: 0,
		name: "Kakaós csiga",
		desc: "nagyon fincsi, nagyon kakaós csiga",
		images: [
			"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZf4_fCAz3jf5xw-M5e6T3XBIpM2O7RV7olBdzud2SZJnDMnzfyhqhItk&s=10",
			"https://rupanerkonyha.hu/wp-content/uploads/2017/10/DSC_0426k.jpg",
		],
		recipe:
		{
			steps: [
				{ name: "só", amount: "1 csipet", leírás: "add hozzá a sót" },
				{ name: "kakaó", amount: "2 ek", leírás: "tedd bele a kakaót" },
			],
			totalTime: "60 perc"
		}
	},
	{
		id: 0,
		name: "Kakaós csiga",
		desc: "nagyon fincsi, nagyon kakaós csiga",
		images: [
			"https://rupanerkonyha.hu/wp-content/uploads/2017/10/DSC_0426k.jpg",
			"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZf4_fCAz3jf5xw-M5e6T3XBIpM2O7RV7olBdzud2SZJnDMnzfyhqhItk&s=10",
		],
		recipe:
		{
			steps: [
				{ name: "só", amount: "1 csipet", leírás: "add hozzá a sót" },
				{ name: "kakaó", amount: "2 ek", leírás: "tedd bele a kakaót" },
			],
			totalTime: "60 perc"
		}
	},
	{
		id: 0,
		name: "Kakaós csiga",
		desc: "nagyon fincsi, nagyon kakaós csiga",
		images: [
			"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZf4_fCAz3jf5xw-M5e6T3XBIpM2O7RV7olBdzud2SZJnDMnzfyhqhItk&s=10",
			"https://rupanerkonyha.hu/wp-content/uploads/2017/10/DSC_0426k.jpg",
		],
		recipe:
		{
			steps: [
				{ name: "só", amount: "1 csipet", leírás: "add hozzá a sót" },
				{ name: "kakaó", amount: "2 ek", leírás: "tedd bele a kakaót" },
			],
			totalTime: "60 perc"
		}
	},
	{
		id: 0,
		name: "Kakaós csiga",
		desc: "nagyon fincsi, nagyon kakaós csiga",
		images: [
			"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZf4_fCAz3jf5xw-M5e6T3XBIpM2O7RV7olBdzud2SZJnDMnzfyhqhItk&s=10",
			"https://rupanerkonyha.hu/wp-content/uploads/2017/10/DSC_0426k.jpg",
		],
		recipe:
		{
			steps: [
				{ name: "só", amount: "1 csipet", leírás: "add hozzá a sót" },
				{ name: "kakaó", amount: "2 ek", leírás: "tedd bele a kakaót" },
			],
			totalTime: "60 perc"
		}
	},
]

const base = _id("base")


results.forEach(resultD => {


	let resultE = _parse(`
        div / class:result / ?*backgroundImage : style />
            div / class:nameBox />
                span / class:title />
					"${resultD.name} />
				</
                div / class:desc />
					"${resultD.desc} />
                </
            </
        </
		`,{style : `'url(${resultD.images[0]})'`})

	_add(base, resultE)
});





