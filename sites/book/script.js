for (let i = 0; i < 5; i++) {

	
	let card = _parse(`
		
		div /class:recipeCard />
                div /class:container />
                div /class:horizontal />
                    a /class:thumbnail /href:"#" />
                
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
                        "HGBFW AJH OHJUI/>
                    </
                    "ghweger rgeg ejrg erg erkg ouierhuguherigeri gerg huiergui eriu g/>
                </
            </
        </
		
		
		
		`)


		_id("root").appendChild(card)
}