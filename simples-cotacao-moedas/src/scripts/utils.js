const input1 = document.getElementById('input-1');
const input2 = document.getElementById('input-2');

export function resultadoDaConversao() {
	const varInput1 = input1.valueAsNumber;
	const varInput2 = input2.valueAsNumber;
	document.querySelector('#res-converter').innerText = converte(varInput1, varInput2).toFixed(2);
}

export function converte(input1, input2) {
	return input1 * input2
}

const htmlElement = document.documentElement

export function toggleMode() {

	function darkMode() {
		return htmlElement.dataset.theme = 'themeDark'
	}

	function lightMode() {
		return htmlElement.dataset.theme = 'themeLight'
	}

	return { darkMode, lightMode }
}

const meuToggle = document.querySelector("#meuToggle")
const buttonCoverte = document.querySelector("#button-coverter")
const tipotheme = localStorage.getItem('themeMode') || 'themeDark'

if (meuToggle) {
	if (tipotheme === "themeDark") {
		htmlElement.dataset.theme = "themeDark"
		meuToggle.checked = true
	} else {
		htmlElement.dataset.theme = "themeLight"
		meuToggle.checked = false
	}

	meuToggle.addEventListener('change', () => {
		const mode = toggleMode()
		efeitoTransisaoTema()

		if (htmlElement.dataset.theme === 'themeDark') {
			localStorage.setItem('themeMode', 'themeLight')
			mode.lightMode()
			meuToggle.checked = false
		} else {
			localStorage.setItem('themeMode', 'themeDark')
			mode.darkMode()
			meuToggle.checked = true
		}
	})
}

let transitionTimeout
function efeitoTransisaoTema() {
    htmlElement.classList.add("theme-transition")
	clearTimeout(transitionTimeout)
    transitionTimeout = setTimeout(() => {
        htmlElement.classList.remove("theme-transition")
    }, 350)
}
