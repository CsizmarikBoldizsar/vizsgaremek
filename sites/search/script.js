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
			"https://www.5percangol.hu/wp-content/uploads/2025/03/IMG_0390.jpg",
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
			"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQ87eXjaaD3Q3NqcTDdOVtTEVKExNgzOPCXMdnpOZqpw&s=10",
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
			"https://i0.wp.com/termeszetesenvegan.hu/wp-content/uploads/2023/11/keszre-sult-vegan-kakaos-csiga-recept.jpg",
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

const root = _id("root")


results.forEach(resultD => {


	let resultE = _parse(`
        div /class:recipeCard />
                div /class:container />
                div /class:horizontal />
                    a /class:thumbnail /href:"#" /?*backgroundImage : style />
                
                    </
                    div /class:stats />
                        a /class:profile /href:"#" />
                            div /class:image />
                            </
                
                            div /class:name />
                                "Kuko Rica />
                            </
                        </
                        div /class:saves />
							
                            div /class:save saved /> </

                            div /class:count /> "100/> </
                        </
                    </
                </
                div /class:info />
                    div /class:title />
                        "${resultD.name}/>
                    </
                    "${resultD.desc}/>
                </
            </
        </
		`,{style : `'url(${resultD.images[0]})'`})

	_add(root, resultE)
});





