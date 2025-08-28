const themes = [
    "light",
    "dark",
    "cupcake",
    "bumblebee",
    "emerald",
    "corporate",
    "synthwave",
    "retro",
    "cyberpunk",
    "valentine",
    "halloween",
    "garden",
    "forest",
    "aqua",
    "lofi",
    "pastel",
    "fantasy",
    "wireframe",
    "black",
    "luxury",
    "dracula",
    "cmyk",
    "autumn",
    "business",
    "acid",
    "lemonade",
    "night",
    "coffee",
    "winter",
    "dim",
    "nord",
    "sunset",
    "abyss",
    "silk",
    "caramellatte",
  ];
  
  let select = document.querySelector("#select")
  
  themes.map(item => {
    let button = document.createElement("button");
    button.textContent = item;
    document.querySelector("#buttons").appendChild(button);
    button.classList.add("btn", "btn-soft", "btn-primary" , "btn-sm", "min-w-[230px]", "flex-1", "capitalize");
  })
  
  themes.map(item => {
      let option = document.createElement("option");
      option.textContent = item;
      document.querySelector("#select").appendChild(option);
      option.setAttribute("value", item);
  })
  
  let buttons = document.querySelectorAll("#buttons button");
  
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      document.documentElement.setAttribute(
        "data-theme",
        button.textContent.toLowerCase()
      );
    });
  });
  
  select.addEventListener("change", (e) => {
      console.log(e.target.value)
  
      document.documentElement.setAttribute("data-theme",e.target.value);
  })

