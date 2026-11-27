const assets = "../Links_soft_air/neue-sammlung-2026-11-13/"
const photoFolder = "../Links_Soft_air_Foto_WEB/"
const collage = document.getElementById("collage")
const title = document.querySelector(".essay-heading h1")

for (const [wordIndex, word] of ["SOFT", "AIR"].entries()) {
    const wordElement = document.createElement("span")
    wordElement.className = "essay-heading__word"
    wordElement.setAttribute("aria-hidden", "true")

    Array.from(word).forEach((character, characterIndex) => {
        const letter = document.createElement("span")
        letter.className = "essay-heading__letter"
        letter.style.setProperty("--letter-index", wordIndex * 5 + characterIndex)
        letter.textContent = character
        wordElement.append(letter)
    })

    title.append(wordElement)
}

const photoCollection = [
    { image: "Bild 13.jpg", alt: "Nächtliches analoges Porträt vor einem Schaufenster" },
    { image: "PHO00366.JPG", alt: "Nächtliche Aufnahme mit Spiegelung im Fenster" },
    { image: "PHO00637.JPG", alt: "Person mit Naive-Shirt und Getränk" },
    { image: "PHO00648.JPG", alt: "Schwarzes Jeff-Mills-Konzertshirt" },
    { image: "IMG_0515.JPG", alt: "Person in rotem Licht" },
    { image: "R1-09096-0025.JPG", alt: "Schwarz-Weiß-Aufnahme einer Person mit Kamera" },
    { image: "IMG_0024.jpeg", alt: "Schwarz-Weiß-Aufnahme einer lesenden Person am Fenster" },
    { image: "R1-02486-0020 Kopie.JPG", alt: "Nahaufnahme eines analogen Porträts" },
    { image: "IMG_0018.jpeg", alt: "Schwarz-Weiß-Aufnahme von Kleidung auf einem Wäscheständer" },
    { image: "IMG_0499.JPG", alt: "Handgeschriebener Schriftzug auf einer Wand" },
    { image: "B4CA4EA9-4054-4A17-BDDE-9C44C99042E5.jpg", alt: "Mit Fotos und bunten Buchstaben dekorierter Kühlschrank" },
    { image: "IMG_0006.jpeg", alt: "Schwarz-Weiß-Porträt einer Frau mit Sonnenbrille" },
    { image: "R1-08311-021A.jpg", alt: "Gelbe Bahn in einer Berliner Straßenszene" },
]

const allPhotoFiles = [
    "B4CA4EA9-4054-4A17-BDDE-9C44C99042E5.jpg",
    "Bild 13.jpg",
    "Bild 16.tif",
    "Bild 7.tif",
    "Bild 9.tif",
    "IMG_0006.jpeg",
    "IMG_0009.tif",
    "IMG_0012 Kopie.tif",
    "IMG_0018.jpeg",
    "IMG_0024.jpeg",
    "IMG_0034 Kopie.tif",
    "IMG_0499.JPG",
    "IMG_0502.JPG",
    "IMG_0503.JPG",
    "IMG_0510.JPG",
    "IMG_0514.JPG",
    "IMG_0515.JPG",
    "IMG_0520.JPG",
    "IMG_0526.JPG",
    "IMG_0528.JPG",
    "IMG_0568.JPG",
    "IMG_0577.JPG",
    "IMG_0583.JPG",
    "IMG_0585.JPG",
    "IMG_0589.JPG",
    "IMG_0592.JPG",
    "IMG_0596.JPG",
    "IMG_0600.JPG",
    "IMG_0602.JPG",
    "IMG_6695.jpg",
    "PHO00366.JPG",
    "PHO00637.JPG",
    "PHO00648.JPG",
    "R1-00016-013A.JPG",
    "R1-00016-036A.JPG",
    "R1-02486-0020 Kopie.JPG",
    "R1-05874-0014.JPG",
    "R1-06665-0030.JPG",
    "R1-07036-0004.JPG",
    "R1-07036-0031.JPG",
    "R1-07824-002A.JPG",
    "R1-07824-004A.JPG",
    "R1-07825-032A.JPG",
    "R1-07825-033A.JPG",
    "R1-08311-002A.JPG",
    "R1-08311-021A.jpg",
    "R1-08986-028A.tif",
    "R1-08986-033A.JPG",
    "R1-09096-0001.JPG",
    "R1-09096-0006.JPG",
    "R1-09096-0007.JPG",
    "R1-09096-0013.JPG",
    "R1-09096-0014.JPG",
    "R1-09096-0017.JPG",
    "R1-09096-0018.JPG",
    "R1-09096-0019.JPG",
    "R1-09096-0020.JPG",
    "R1-09096-0023.JPG",
    "R1-09096-0024.JPG",
    "R1-09096-0025.JPG",
    "R1-09096-0027.JPG",
    "R1-09096-0029.JPG",
    "R1-09096-0030.JPG",
    "R1-09096-0034.JPG",
    "R1-09171-0024.jpg",
    "januar00013.jpg",
    "josybearbeitete.jpg",
]

const tiffPhotoFiles = new Set(allPhotoFiles.filter(file => /\.tif$/i.test(file)))

const sections = [
    {
        text: "Aufbauend auf meinem visuellen Essay „In the Air“ möchte ich mich weiterhin mit der Frage nach der Authentizität von Bild und Schrift beschäftigen. Wie sieht etwas aus, das in der Luft liegt, fotografisch und typografisch?",
        image: "Bildschirmfoto 2026-10-21 um 19.02.06.png",
        alt: "Bunte Buchstaben auf hellem Grund",
    },
    {
        text: "Die 90er Jahre werden momentan ikonisiert und lösen aufgrund eines hypothetischen Trendrhythmus von 30 Jahren Amüsanz und Nostalgie aus. Eine Nostalgie nach einer Zeit, die ich selbst nicht erlebt habe.",
        image: "Bildschirmfoto 2026-10-14 um 17.58.45.png",
        alt: "Standbild aus einem Musikvideo",
    },
    {
        text: "Svetlana Boym beschreibt eine reflektierende und restaurative Nostalgie*. In Anlehnung an Boym bezeichne ich dies als geliehene Nostalgie. Woher kommt diese Sehnsucht, und welche Identitätsmarker wie Konsumobjekte und Ästhetiken lösen eine Resonanz bei der heutigen Generation aus?",
        image: "IMG_0585.JPG",
        alt: "Analoge Nahaufnahme zweier Personen",
    },
    {
        text: "Wie formt sich Identität über vergangene Zukunftsvorstellungen? Ist Nostalgie eine Identitätsstrategie?",
        image: "original_7245172b0109bb5c3b75d1adf954b04d.jpg",
        alt: "Seite aus einem alten MTV-Notizbuch",
    },
    {
        text: "Wie kann ich die Generation Z im Jahr 2026 betrachten und untersuchen, so wie wir es mit vergangenen Zeitaltern und Epochen tun? Ich möchte wiederkehrende Styles und Trends als gesellschaftliche Phänomene deuten und gleichzeitig ihre Auswirkungen im Kontext des Zeitgeschehens hinterfragen.",
        image: "IMG_0502.JPG",
        alt: "Analoges Porträt einer Person",
    },
    {
        text: "Besonders spannend dafür ist die Mikroästhetik des Gen X Soft-Club, da diese die Ästhetik einer Lost Future beschreibt. Als rückblickende Konsumklassifikation für 25- bis 35-Jährige der späten 90er bis frühen 2000er zeigt die Ästhetik einen sterilen und gleichzeitig organischen Futurismus.",
        image: "Bildschirmfoto 2026-10-25 um 13.30.33.png",
        alt: "Schwarzer analoger Schriftzug Chillout",
    },
    {
        text: "Es ist eine erdverbundene, melancholische Space-Utopie, die eine Ästhetisierung von öffentlichen Verkehrsmitteln, Flughäfen und der Clubkultur beinhaltet und in die Mainstream-Kultur durchsickert.¹ Dies kann als Design einer verlorenen Zukunft² gelesen werden, „one where progress still seemed capable of creating beauty, privacy, and quiet spaces instead of constant noise“².",
        image: "IMG_0503.JPG",
        alt: "Analoge Momentaufnahme",
    },
    {
        text: "Diesen Style möchte ich in Kontrast zur heutigen ästhetischen Gleichzeitigkeit und leider sehr entromantisierten Künstlichen Intelligenz setzen. Soft Club ist eine glänzende Zukunftsfantasie, die nie eingetroffen ist. Ist das Sehnen nach einer Zeit, die man nicht erlebt hat, authentisch oder Performance?",
        image: "IMG_0577.JPG",
        alt: "Analoge Momentaufnahme",
    },
    {
        text: "Mein Vorhaben besteht aus einer Ambivalenz, das abzubilden, womit mein Umfeld mich prägt und gleichzeitig aufrecht zu erhalten, wie roh, flüchtig und natürlich es ist. Die Atmosphäre einer Uneindeutigkeit bleibt. Mich interessiert ein Raum aus gefühlten und nachvollziehbaren Situationen, die eine Nostalgie nach Wiederholung auslöst.",
        image: "IMG_0589.JPG",
        alt: "Analoge Momentaufnahme",
    },
    {
        text: "Wiederholung von z. B. Bench Jacken, Paris Hilton und bald vielleicht auch von Labubus. Sehnsucht nach visuellen Reizen, die Nahbarkeit, Ehrlichkeit und Unverstelltheit zeigen. Oder repräsentieren.",
        image: "IMG_0596.JPG",
        alt: "Analoge Momentaufnahme",
    },
    {
        text: "Somit kreise ich um die Frage nach Identitätsbildung innerhalb eines Trendrhythmus der Mimese. Dabei geht es um die Ambivalenz des Navigierens von Zugehörigkeitsbedürfnissen in einem permanenten Drang nach Abgrenzung und Individualismus.",
        image: "Bildschirmfoto 2026-10-21 um 19.02.06.png",
        alt: "Bunte Buchstaben auf hellem Grund",
    },
    {
        text: "Normcore vs. Mainstream vs. Stereotype vs. (Anti-)Pick-Me. Entsteht aber nicht gleichzeitig auch ein Zusammenhalt, wenn alle die gleichen Dinge toll finden und sich damit zugehörig fühlen? Die Zuordnung, Einordnung und Abgrenzung von früheren Generationen gehört zur Entwicklung der eigenen Individualität dazu.",
        image: "IMG_0528.JPG",
        alt: "Analoge Momentaufnahme",
    },
    {
        text: "Reaktion, Gegenreaktion und dann Improvisation? Geschmack wird per Instagram Reel vermittelt und Ästhetik ist per Tutorial erlernbar und mit Kaufanweisungen verbunden. (Beispiele dafür sind die Clean-Girl-Aesthetic, Cottage-Core, Office-Siren, Indie-Sleaze oder Ballet-Core.)",
        image: "IMG_0585.JPG",
        alt: "Analoge Nahaufnahme zweier Personen",
    },
    {
        text: "Die visuelle Sprache der Exklusivität wird scrollend kommuniziert, während sie parallel dazu verpackt und verkauft wird.",
        image: "Bildschirmfoto 2026-10-25 um 13.30.33.png",
        alt: "Schwarzer analoger Schriftzug Chillout",
    },
    {
        text: "Identität wird wie eine Rolle performt, die vor einem Publikum aufgeführt wird. Erving Goffman beschreibt Identität als Inszenierung und gibt seinem 1956 erschienenen Buch den Titel „The Presentation of Self in Everyday Life”.",
        image: "IMG_0502.JPG",
        alt: "Analoges Porträt einer Person",
    },
    {
        text: "Judith Butler grenzt sich von dieser Theorie ab und entwickelt darauf aufbauend die Gender-Performativität. Nach dieser Theorie entstehen Identität und Geschlecht erst durch die ständige Wiederholung gesellschaftlicher Normen und Diskurse. Performance, Inszenierung und Identitätsbildung stehen dabei stets im Kontext der Frage nach Authentizität und ihrer Bedeutung.",
        image: "IMG_0503.JPG",
        alt: "Analoge Momentaufnahme",
    },
    {
        text: "Foucault beschreibt ein „Panoptikum” und liefert damit eine Überwachungslogik. Kontext, Ursprung, Wahrhaftigkeit und Bezug zur Herkunft sind mit Ehrlichkeit und Aufrichtigkeit verbunden, die wiederum mit einem Gefühl von Authentizität einhergehen.",
        image: "original_7245172b0109bb5c3b75d1adf954b04d.jpg",
        alt: "Seite aus einem alten MTV-Notizbuch",
    },
    {
        text: "Ein popkulturelles Synonym dafür ist das Gegenteil von Nonchalance, also das bewusste Zeigen von Bemühungen, Überambitioniertheit und echten Emotionen. Das versteckte Streben nach Coolness, Nonchalance, Echtheit und Authentizität ist somit un-authentisch und eine performte Authentizität.",
        image: "IMG_0577.JPG",
        alt: "Analoge Momentaufnahme",
    },
    {
        text: "Susan Sontag beschreibt in ihren „Notes on Camp” „Being as playing a role” mit einer „Seriousness that fails” und stellt damit das ironisch bewusste offene Ausstellen der Übertreibung und des puren naiven Stils über vermeintliche Normalität.",
        image: "Bildschirmfoto 2026-10-14 um 17.58.45.png",
        alt: "Standbild aus einem Musikvideo",
    },
    {
        text: "Susan Sontags „Notes on Camp” beschreiben und popularisieren eine kulturelle Praxis und eine Strategie marginalisierter Gruppen, besonders innerhalb der queeren Community, um Identität als Performance sichtbar zu machen. Sontags Camp-Sensibilität ist ohne diesen Hintergrund nicht denkbar.",
        image: "IMG_0589.JPG",
        alt: "Analoge Momentaufnahme",
    },
    {
        text: "Die Weiterentwicklung und heutige Kontextualisierung innerhalb der Popkultur wird kritisiert, wenn gar in Frage gestellt wird, ob Camp im heutigen Zeitalter noch existiert.",
        image: "Bildschirmfoto 2026-10-21 um 19.02.06.png",
        alt: "Bunte Buchstaben auf hellem Grund",
    },
    {
        text: "Die Soziologin Esther Newton schrieb in ihrer Arbeit Mother Camp: “there is very little agreement on what camp is because camp is in the eye of the beholder; that is, different homosexuals like different things—and because of the spontaneity and individuality of camp, camp taste is always changing.” Sean Griffin beschreibt Camp als “somewhat amorphous”.",
        image: "IMG_0585.JPG",
        alt: "Analoge Nahaufnahme zweier Personen",
    },
    {
        text: "Curator Andrew Bolton, after his show Camp: Notes on Fashion at the New York Metropolitan Museum of Art, explains that context is also important for understanding the power and relevance of camp: “Camp tends to come to the fore through moments of social and political instability, when our society is deeply polarized. The 1960s is one such moment, as were the 1980s, so, too, are the times in which we're living.”",
        image: "IMG_0503.JPG",
        alt: "Analoge Momentaufnahme",
    },
    {
        text: "Er sagt in einem Interview außerdem, wie Camp nach dem Mainstreaming mehr und mehr unsichtbar wird und verschwindet.",
        image: "IMG_0528.JPG",
        alt: "Analoge Momentaufnahme",
    },
    {
        text: "Trends haben wie schon erwähnt einen Rhythmus. Algorithmen verarbeiten Daten in sequenziellen Schritten und funktionieren als Anleitung zur Lösung eines Problems.",
        image: "Bildschirmfoto 2026-10-25 um 13.30.33.png",
        alt: "Schwarzer analoger Schriftzug Chillout",
    },
    {
        text: "Im Kontrast steht jedoch ein Taktgefühl gegen einen mathematischen Algorithmus, welcher kein Gefühl für Musik oder Ästhetik besitzt; er arbeitet rein logisch. Somit stehen Gefühle der Mathematik gegenüber. Lässt sich also der Atmosphäre von Authentizität die Berechenbarkeit** gegenüberstellen?",
        image: "IMG_0596.JPG",
        alt: "Analoge Momentaufnahme",
    },
]

const keywordClasses = new Map([
    ["authentizität", "authentizitaet"],
    ["nostalgie", "nostalgie"],
    ["rhythmus", "rhythmus"],
    ["gen z", "gen-z"],
])

const keywordOverlays = new Map()
const hoveredKeywords = new Set()
const focusedKeywords = new Set()

function fitKeywordOverlay(overlay) {
    const word = overlay.querySelector(".essay-real__word")
    const letters = [...word.children]
    word.style.removeProperty("font-size")
    word.style.animation = "none"
    word.style.transform = "none"
    letters.forEach(letter => {
        letter.style.animation = "none"
        letter.style.fontVariationSettings = '"wght" 800, "wdth" 151'
    })
    const baseSize = Number.parseFloat(getComputedStyle(word).fontSize)
    const naturalWidth = letters.reduce((width, letter) => {
        const margin = Number.parseFloat(getComputedStyle(letter).marginRight) || 0
        return width + letter.getBoundingClientRect().width + margin
    }, 0)
    const fitScale = Math.min(1, window.innerWidth * 0.92 / naturalWidth)
    word.style.fontSize = `${baseSize * fitScale}px`
    word.style.removeProperty("animation")
    word.style.removeProperty("transform")
    letters.forEach(letter => {
        letter.style.removeProperty("animation")
        letter.style.removeProperty("font-variation-settings")
    })
}

for (const [keyword, word] of [["authentizitaet", "real"], ["nostalgie", "honest"]]) {
    const overlay = document.createElement("div")
    overlay.className = `essay-real essay-real--${keyword}`
    overlay.setAttribute("aria-hidden", "true")
    overlay.hidden = true

    const overlayWord = document.createElement("span")
    overlayWord.className = "essay-real__word"
    overlayWord.setAttribute("aria-label", word)
    Array.from(word).forEach((character, index) => {
        const letter = document.createElement("span")
        letter.className = "essay-real__letter"
        letter.style.setProperty("--letter-index", index)
        letter.setAttribute("aria-hidden", "true")
        letter.textContent = character
        overlayWord.append(letter)
    })

    overlay.append(overlayWord)
    document.body.append(overlay)
    keywordOverlays.set(keyword, overlay)
}

function updateKeywordOverlays() {
    const activeKeyword = [...focusedKeywords, ...hoveredKeywords].at(-1)
    for (const [keyword, overlay] of keywordOverlays) {
        const shouldShow = keyword === activeKeyword
        if (shouldShow) {
            if (overlay.hidden) {
                overlay.hidden = false
            }
            fitKeywordOverlay(overlay)
        } else if (!overlay.hidden) {
            overlay.hidden = true
        }
    }
}

window.addEventListener("resize", updateKeywordOverlays)

function appendTextWithKeywords(paragraph, text) {
    const matches = text.matchAll(/Authentizität|Nostalgie|Rhythmus|Gen Z/giu)
    let lastIndex = 0

    for (const match of matches) {
        paragraph.append(document.createTextNode(text.slice(lastIndex, match.index)))

        const keyword = document.createElement("span")
        keyword.className = `essay-keyword essay-keyword--${keywordClasses.get(match[0].toLocaleLowerCase("de-DE"))}`
        const keywordKey = keywordClasses.get(match[0].toLocaleLowerCase("de-DE"))
        if (keywordOverlays.has(keywordKey)) {
            keyword.tabIndex = 0
            keyword.setAttribute("role", "button")
            const overlayWord = keywordKey === "authentizitaet" ? "real" : "honest"
            keyword.setAttribute("aria-label", `${match[0]}: ${overlayWord} anzeigen`)
            keyword.addEventListener("pointerenter", () => {
                hoveredKeywords.delete(keywordKey)
                hoveredKeywords.add(keywordKey)
                updateKeywordOverlays()
            })
            keyword.addEventListener("pointerleave", () => {
                hoveredKeywords.delete(keywordKey)
                updateKeywordOverlays()
            })
            keyword.addEventListener("focus", () => {
                focusedKeywords.delete(keywordKey)
                focusedKeywords.add(keywordKey)
                updateKeywordOverlays()
            })
            keyword.addEventListener("blur", () => {
                focusedKeywords.delete(keywordKey)
                updateKeywordOverlays()
            })
        }

        Array.from(match[0]).forEach((character, index) => {
            if (/\s/.test(character)) {
                keyword.append(document.createTextNode(character))
                return
            }

            const letter = document.createElement("span")
            letter.className = "essay-keyword__letter"
            letter.style.setProperty("--letter-index", index)
            letter.textContent = character
            keyword.append(letter)
        })

        paragraph.append(keyword)
        lastIndex = match.index + match[0].length
    }

    paragraph.append(document.createTextNode(text.slice(lastIndex)))
}

const fragmentLayouts = [
    { start: 1, span: 8 },
    { start: 5, span: 8 },
    { start: 2, span: 9 },
    { start: 1, span: 7 },
    { start: 5, span: 8 },
    { start: 3, span: 10 },
]

const fullBleedTimers = new WeakMap()

function showFullBleedImage(article) {
    if (!article.querySelector(".essay-fragment__image, .photo-gallery__image") || article.classList.contains("is-full-bleed-expired")) {
        return
    }

    article.classList.add("is-full-bleed")
    const timer = window.setTimeout(() => {
        article.classList.remove("is-full-bleed")
        article.classList.add("is-full-bleed-expired")
        fullBleedTimers.delete(article)
    }, 2000)
    fullBleedTimers.set(article, timer)
}

function resetFullBleedImage(article) {
    const timer = fullBleedTimers.get(article)
    if (timer !== undefined) {
        window.clearTimeout(timer)
        fullBleedTimers.delete(article)
    }

    article.classList.remove("is-full-bleed", "is-full-bleed-expired")
}

function addSection(section, index) {
    const article = document.createElement("article")
    article.className = "essay-fragment"
    article.tabIndex = 0
    const layout = fragmentLayouts[index % fragmentLayouts.length]
    article.style.setProperty("--grid-start", layout.start)
    article.style.setProperty("--grid-span", layout.span)

    const text = document.createElement("p")
    text.className = "essay-fragment__text"
    appendTextWithKeywords(text, section.text)
    article.appendChild(text)

    if (index % 2 === 1) {
        const photo = photoCollection[Math.floor(index / 2)]
        article.classList.add("essay-fragment--with-image")
        const image = document.createElement("img")
        image.className = "essay-fragment__image"
        image.src = `${assets}${photo.image}`
        image.alt = photo.alt
        image.loading = "lazy"
        image.decoding = "async"
        article.appendChild(image)
        article.addEventListener("pointerenter", () => showFullBleedImage(article))
        article.addEventListener("pointerleave", () => resetFullBleedImage(article))
        article.addEventListener("focusin", () => showFullBleedImage(article))
        article.addEventListener("focusout", event => {
            if (!article.contains(event.relatedTarget)) {
                resetFullBleedImage(article)
            }
        })
    }

    collage.appendChild(article)
}

sections.forEach(addSection)

const photoGallery = document.createElement("section")
photoGallery.className = "photo-gallery"
photoGallery.setAttribute("aria-label", "Fotogalerie")

const galleryHeading = document.createElement("h2")
galleryHeading.className = "photo-gallery__heading"
galleryHeading.textContent = "Bildarchiv"
photoGallery.appendChild(galleryHeading)

for (const filename of allPhotoFiles) {
    const item = document.createElement("figure")
    item.className = "photo-gallery__item"
    item.tabIndex = 0

    const image = document.createElement("img")
    image.className = "photo-gallery__image"
    image.alt = `Fotografie: ${filename.replace(/\.[^.]+$/, "")}`
    image.loading = "lazy"
    image.decoding = "async"
    const encodedFilename = encodeURIComponent(filename)
    image.src = tiffPhotoFiles.has(filename)
        ? `assets/Links_Soft_air_Foto_WEB/${encodeURIComponent(filename.replace(/\.tif$/i, ".jpg"))}`
        : `${photoFolder}${encodedFilename}`
    item.appendChild(image)
    item.addEventListener("pointerenter", () => showFullBleedImage(item))
    item.addEventListener("pointerleave", () => resetFullBleedImage(item))
    item.addEventListener("focusin", () => showFullBleedImage(item))
    item.addEventListener("focusout", event => {
        if (!item.contains(event.relatedTarget)) {
            resetFullBleedImage(item)
        }
    })
    photoGallery.appendChild(item)
}

document.querySelector(".artboard").appendChild(photoGallery)
