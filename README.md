<!--
author:   Prof. Dr. Sebastian Zug, Dr. André Dietrich
email:    sebastian.zug@informatik.tu-freiberg.de
version:  1.0.1
language: de
narrator: Deutsch Female
comment:  Übungsseite für Einsteigerinnen und Einsteiger im Jobcenter: das Erstgespräch bis zum Kooperationsplan, mit einem Rollenspiel.

import: https://raw.githubusercontent.com/LiaTemplates/pixijs/0.5.2/README.md
script: assets/images/erstgespraech/gespraech.js

@style
:root {
  --global-font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
  --global-font-headline: var(--global-font-family);
}

:root.lia-variant-light {
  --color-background: 255, 255, 255;
  --color-text: 31, 41, 51;
  --color-border: 207, 213, 219;
  --lia-grey-lighter: 244, 246, 248;
  --lia-grey-light: 233, 237, 241;
}

:root.lia-variant-dark {
  --color-background: 24, 28, 33;
  --color-text: 242, 244, 246;
  --color-border: 84, 94, 105;
  --lia-grey-dark: 36, 42, 48;
  --lia-anthracite: 47, 54, 62;
}

:root:is(.lia-theme-default, .lia-theme-custom) {
  --color-highlight: 190, 18, 45;
  --color-highlight-dark: 154, 16, 36;
  --color-highlight-menu: 190, 18, 45;
  --color-accent: rgb(190, 18, 45);
}

:root.lia-variant-dark:is(.lia-theme-default, .lia-theme-custom) {
  --color-highlight-dark: 255, 155, 168;
  --color-accent: rgb(255, 155, 168);
}

.lia-slide__content {
  font-family: var(--global-font-family);
}

.lia-slide__content .h1 {
  font-family: var(--global-font-headline);
  font-weight: 720;
  line-height: 1.2;
  padding-inline-start: 0.65em;
  border-inline-start: 0.16em solid var(--color-accent);
}

.lia-slide__content :focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 3px;
}
@end
-->

# Das Erstgespräch – ein Rollenspiel

[![LiaScript](https://raw.githubusercontent.com/LiaScript/LiaScript/master/badges/course.svg)](https://liascript.github.io/course/?https://raw.githubusercontent.com/LiaPlayground/DemoArbeitsagentur/main/README.md)

<div style="font-size: 1.4em; font-weight: 600; margin-top: -0.5rem; margin-bottom: 1.5rem;">Demonstrator: LiaScript in der Mitarbeiterschulung</div>

![Herr B. und Frau A. sitzen sich in einem hellen Beratungszimmer gegenüber; Herr B. begrüßt Frau A. in einer Sprechblase](assets/images/titelbild-szene.png)<!-- style="float: right; width: 48%; margin: 0 0 1rem 1.5rem;" -->

Sie führen bald Ihre ersten Erstgespräche im Jobcenter. Hier lernen Sie den Ablauf kennen und üben ihn mit Frau A., einer neuen Kundin.

<div style="clear: both;"></div>

> [!WARNING] Hinweis
> Beispiel nach öffentlichen Unterlagen · für Laptop und Bildschirm gestaltet. Einzelheiten zum Material unter [„Über diese Seite“](#über-diese-seite).

## Das lernen Sie hier

Am Ende dieser Seite können Sie …

1. … sich anhand der Daten in VerBIS auf ein Erstgespräch vorbereiten: die Informationen zusammenfassen und ableiten, was im Gespräch noch zu klären ist.
2. … in einer Gesprächssituation eine passende Frage zur Potenzialanalyse wählen und begründen.
3. … angemessen reagieren, wenn eine Kundin einem Schritt des Kooperationsplans nicht zustimmt.

Auf jeder Folie finden Sie drei Arten von Inhalt: **📘 Wissen** (allgemeine Erklärungen), **📁 Der Fall** (alles zu Frau A.) und **✍️ Ihre Aufgabe** (Übungen und Fragen).

## Ihr erster Kundentermin

> [!TIP] 📘 Wissen – worum es im Erstgespräch geht
> - **Kennenlernen:** Was bringt die Kundin mit, was steht ihr im Weg? Das ist die **Potenzialanalyse**.
> - **Gemeinsam planen:** Ein Ziel und die nächsten Schritte, festgehalten im **Kooperationsplan**. Die Kundin erhält ihn schriftlich; er wird spätestens alle sechs Monate gemeinsam fortgeschrieben.

> [!NOTE] 📁 Der Fall – was schon in VerBIS steht (Beispiel)
> Frau A. hat Grundsicherungsgeld beantragt und kommt heute zum ersten Mal zu Ihnen, persönlich im Jobcenter.
>
> - 34 Jahre, alleinerziehend, eine Tochter (6 Jahre, erste Klasse)
> - gelernte Verkäuferin, zuletzt beschäftigt bis 2020 im Einzelhandel
> - wohnt am Stadtrand, kein eigenes Auto

    --{{1}}--
Jetzt sind Sie dran: Überlegen Sie, was sich aus den Daten in VerBIS begründet vermuten lässt, und was Sie Frau A. im Gespräch fragen wollen.

      {{1}}
<div>

---

**✍️ Ihre Aufgabe**

Welche Hürden für eine Arbeitsaufnahme lassen sich aus den Daten in VerBIS **begründet vermuten** – und sollten deshalb im Gespräch angesprochen werden?

<!-- data-hint-button="1" data-solution-button="false" -->
- [[X]] Die Betreuung der Tochter am Nachmittag
- [[ ]] Gesundheitliche Einschränkungen von Frau A.
- [[X]] Der Weg zu Arbeitsstellen ohne eigenes Auto
- [[ ]] Fehlende Deutschkenntnisse von Frau A.
- [[X]] Die lange Pause seit der letzten Beschäftigung
[[?]] Nur was sich aus den Angaben im Kasten ableiten lässt, ist eine begründete Vermutung. Alles andere wäre eine Unterstellung.

Auch eine begründete Vermutung bleibt eine Frage für das Gespräch – keine Tatsache.

Notieren Sie zwei Fragen, mit denen Sie ins Gespräch gehen:

[[___ ___]]

</div>

## Der Ablauf

> [!TIP] 📘 Wissen – die Phasen des Erstgesprächs
> 1. **Begrüßung und Rahmen** – sich vorstellen, Zweck und Dauer des Gesprächs erklären
> 2. **Potenzialanalyse** – nachfragen, zuhören, Stärken und Hindernisse festhalten
> 3. **Ziele vereinbaren** – ein realistisches Ziel gemeinsam formulieren
> 4. **Kooperationsplan** – die Schritte festhalten: Wer tut was bis wann?
> 5. **Abschluss** – zusammenfassen, offene Fragen klären, nächsten Termin nennen
>
> _Vereinfachtes Schema für den Einstieg – kein offizieller Ablauf._

    --{{1}}--
Jetzt sind Sie dran: Erkennen Sie in zwei kurzen Fällen, welche Phase des Gesprächs gefehlt hat.

      {{1}}
<div>

---

**✍️ Ihre Aufgabe**

Herr B. begrüßt Frau A., erklärt kurz den Ablauf und schlägt dann sofort vor, dass sie sich auf fünf Stellen im Einzelhandel bewirbt. Welche Phase hat er übersprungen?

<!-- data-hint-button="1" data-solution-button="false" -->
- [( )] Ziele vereinbaren
- [(X)] Potenzialanalyse
- [( )] Abschluss
- [( )] Begrüßung und Rahmen
[[?]] Woher weiß Herr B., was Frau A. kann und was ihr im Weg steht?

Am Ende des Gesprächs steht Frau A. auf und fragt: „Und was passiert jetzt eigentlich?“ Welche Phase hat gefehlt?

<!-- data-hint-button="1" data-solution-button="false" -->
- [( )] Potenzialanalyse
- [( )] Ziele vereinbaren
- [( )] Begrüßung und Rahmen
- [(X)] Abschluss
[[?]] Zu welcher Phase gehört der nächste Termin?

</div>

## Die Szene

> [!NOTE] 📁 Der Fall – das Gespräch mit Frau A.
> Sie sind Herr B. An drei Stellen wählen Sie, was er sagt.
>
> Mit **▶ Start** beginnt das Gespräch mit Ton. **Klicken Sie auf die Sprechblase**, um weiterzugehen. Oben rechts können Sie das **Vorlesen** umschalten oder auf **Vollbild** stellen.

```text @Pixi.story
story erstgespraech "Das Erstgespräch mit Frau A."
stage 16:9 #252c32
lang de-DE
option tts=on dim=off textspeed=0
bg zimmer assets/images/erstgespraech/beratungszimmer.webp alt="Helles Beratungszimmer. Frau A. und Herr B. sitzen am Tisch."
image tisch assets/images/erstgespraech/tisch-vorne.webp height=0.1626
char fk "Herr B." herr-neutral.webp type=jobcenter-portrait talk=herr-sprechen.webp voice="Deutsch Male" pitch=0.93 rate=0.94 height=0.68 y=0.91
char a "Frau A." frau-neutral.webp type=jobcenter-portrait talk=frau-sprechen.webp voice="Deutsch Female" pitch=1.05 rate=0.97 height=0.68 y=0.92
var punkte = 0

# start
bg zimmer
show fk at 28%
show a at 72%
show tisch at center
fk: Guten Tag, Frau A. Ich bin Herr B. Heute lernen wir uns kennen und planen gemeinsam die nächsten Schritte.
a: Guten Tag. Ehrlich gesagt bin ich etwas nervös.
: Frau A. ist gelernte Verkäuferin. Nach der Geburt ihrer Tochter war sie sechs Jahre zu Hause.
a: Ich weiß gar nicht, ob mich überhaupt noch jemand nimmt.
: Welche Frage stellen Sie jetzt?
? „Was haben Sie in den letzten Jahren gemacht, das Ihnen Freude gemacht hat?“ -> offen
? „Warum haben Sie denn so lange nicht gearbeitet?“ -> warum
? „Haben Sie schon Bewerbungen geschrieben?“ -> bewerbung

# offen
set punkte += 1
fk: Was haben Sie in den letzten Jahren gemacht, das Ihnen Freude gemacht hat?
a: Ich habe die Kasse im Förderverein des Kindergartens geführt. Und beim Stadtteilfest den Verkaufsstand organisiert.
fk: Das sind genau die Erfahrungen, die wir festhalten sollten.
: Gut gewählt: Die offene Frage nach dem, was gelungen ist, macht Stärken sichtbar.
-> teil2

# warum
fk: Warum haben Sie denn so lange nicht gearbeitet?
a: Weil ich mich um meine Tochter gekümmert habe. Das war ja wohl nicht verboten.
: Die Frage klingt nach Vorwurf. Frau A. rechtfertigt sich, statt von ihren Stärken zu erzählen.
fk: So war das nicht gemeint. Erzählen Sie mir doch, was Sie in der Zeit gemacht haben.
a: Na ja, die Kasse im Förderverein des Kindergartens habe ich geführt.
-> teil2

# bewerbung
fk: Haben Sie schon Bewerbungen geschrieben?
a: Drei. Aber keine Antwort.
: Eine geschlossene Frage zu früh: Sie kennen jetzt eine Zahl, aber noch keine Stärke von Frau A.
fk: Was lag Ihnen bei der Arbeit damals besonders?
a: Der Kontakt mit Kundinnen. Und ich kann gut rechnen.
-> teil2

# teil2
a: Wegen meiner Tochter kann ich aber nur vormittags arbeiten.
: Wie gehen Sie damit um?
? „Ich notiere: vormittags. Wie ist die Betreuung Ihrer Tochter geregelt?“ -> notieren
? „Nur vormittags wird schwer. Ganztags wäre besser.“ -> bewerten

# notieren
set punkte += 1
fk: Ich notiere: vormittags. Wie ist die Betreuung Ihrer Tochter geregelt?
a: Bis 13 Uhr ist sie in der Schule. Das klappt.
: Gut: Sie nehmen die Bedingung auf und fragen nach, statt sie zu bewerten.
-> plan

# bewerten
fk: Nur vormittags wird schwer. Ganztags wäre besser.
a: Dann brauche ich ja gar nicht erst zu suchen.
: Die Bewertung entmutigt. Halten Sie die Einschränkung zuerst fest und fragen Sie nach der Betreuung. Welcher Umfang zumutbar ist, klären Sie dann gemeinsam – nicht mit einem schnellen Urteil.
-> plan

# plan
fk: Mein Vorschlag für den Plan: Sie bewerben sich auf fünf Teilzeitstellen im Einzelhandel. Und Sie nehmen an einem Bewerbungstraining teil.
a: Ein Training? Ich weiß doch, wie man eine Bewerbung schreibt. Da mache ich nicht mit.
: Frau A. lehnt einen Schritt ab. Wie reagieren Sie?
? „Was spricht für Sie dagegen? Was würde Ihnen stattdessen helfen?“ -> nachfragen
? „Wenn Sie nicht mitmachen, kann das Folgen für Sie haben.“ -> folgen
? „Gut, dann streichen wir das Training. Wir sind fertig.“ -> streichen

# nachfragen
set punkte += 1
fk: Was spricht für Sie dagegen? Was würde Ihnen stattdessen helfen?
a: Ein Kurs mit zwanzig Leuten bringt mir nichts. Aber wenn jemand meine Unterlagen durchsieht – das wäre gut.
fk: Dann halten wir fest: Wir sehen Ihre Unterlagen nächste Woche gemeinsam durch.
a: Einverstanden.
end einigung "Sie haben einen Schritt gefunden, den Frau A. mitträgt."

# folgen
fk: Wenn Sie nicht mitmachen, kann das Folgen für Sie haben.
a: Aha. So läuft das hier also.
: Der Hinweis auf Folgen kommt zu früh. Fragen Sie zuerst nach den Gründen. Erst wenn keine Einigung gelingt, sieht das Gesetz eine verbindliche Festlegung vor (§ 15a SGB II).
end druck "Frau A. geht verärgert. Der Plan steht nur auf dem Papier."

# streichen
fk: Gut, dann streichen wir das Training. Wir sind fertig.
a: Ach so … dann sind wir schon fertig?
: Ohne Nachfragen fehlt ein Schritt – und Sie wissen nicht, was Frau A. wirklich braucht.
end ohne "Der Plan ist dünn geworden."
```

    --{{1}}--
Jetzt sind Sie dran: Prüfen Sie, wie Ihr Gespräch mit Frau A. ausgegangen ist, und begründen Sie Ihre erste Frage.

      {{1}}
<div>

---

**✍️ Ihre Aufgabe**

Haben Sie das Gespräch mit einer gemeinsamen Vereinbarung beendet?

@Pixi.check(erstgespraech, ending == "einigung")

Warum eignet sich die Frage nach dem, was Frau A. gern gemacht hat, am besten für den Einstieg?

<!-- data-hint-button="1" data-solution-button="false" -->
- [( )] Sie liefert schnell eine klare Zahl für VerBIS.
- [(X)] Sie macht Stärken sichtbar, ohne Frau A. zu bewerten.
- [( )] Sie klärt die Lücke im Lebenslauf direkt und früh.
[[?]] Denken Sie daran, wie Frau A. in der Szene auf die drei Fragen reagiert hat.

</div>

## Rückblick

> [!TIP] 📘 Wissen – die vier Kernpunkte
> 1. **Vorbereiten:** Daten in VerBIS lesen, begründete Vermutungen als Fragen mitnehmen – keine Unterstellungen.
> 2. Erst kennenlernen, dann planen.
> 3. Offene Fragen nach Stärken öffnen das Gespräch; Fragen, die einen Vorwurf enthalten, schließen es.
> 4. Bei Widerspruch nachfragen: Der Kooperationsplan ist ein *gemeinsamer* Plan.

    --{{1}}--
Jetzt sind Sie dran: Prüfen Sie, was Sie mitnehmen, und schätzen Sie sich selbst ein.

      {{1}}
<div>

---

**✍️ Ihre Aufgabe**

Welche Aussagen passen zu einem guten Erstgespräch?

<!-- data-solution-button="false" -->
- [[X]] Der Kooperationsplan wird gemeinsam mit der Kundin erarbeitet.
- [[ ]] Einschränkungen der Kundin werden sofort bewertet.
- [[X]] Vermutete Hürden aus VerBIS werden im Gespräch als Fragen angesprochen.
- [[X]] Bei Widerspruch fragt die Fachkraft nach den Gründen.
- [[ ]] Die Potenzialanalyse folgt erst nach dem Kooperationsplan.

Wie sicher fühlen Sie sich jetzt bei den drei Lernzielen? (Es gibt keine richtige Antwort.)

[(sicher)(teilweise)(unsicher)]
[                             ] Mich anhand der Daten in VerBIS vorbereiten
[                             ] Eine passende Frage wählen und begründen
[                             ] Auf Widerspruch angemessen reagieren

</div>

## Über diese Seite

> [!IMPORTANT] 🔧 Selbst ausprobieren
> [Diese Seite im LiveEditor öffnen und selbst verändern](https://liascript.github.io/LiveEditor/?/show/file/https://raw.githubusercontent.com/LiaPlayground/DemoArbeitsagentur/main/README.md)

<!-- data-type="none" -->
| Zur Seite | |
|---|---|
| **Zweck** | Übungsseite für den Einstieg im Jobcenter; Demonstrator für LiaScript in der Mitarbeiterschulung |
| **Autoren** | Prof. Dr. Sebastian Zug, Dr. André Dietrich, TU Bergakademie Freiberg |
| **Stand** | 29.11.2026 |
| **Lizenz** | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.de) – nutzen und verändern mit Namensnennung |
| **Darstellung** | für Laptop und Bildschirm gestaltet; für Mobiltelefone wäre ein angepasstes Design nötig |
| **Erstellt mit** | [LiaScript](https://liascript.github.io), Baustein [PixiJS Stories](https://github.com/LiaTemplates/pixijs) |

**📚 Quellen und Hinweise**

1. [§ 15 SGB II – Potenzialanalyse und Kooperationsplan](https://www.gesetze-im-internet.de/sgb_2/__15.html) – was im Erstgespräch erfasst und vereinbart wird
2. [§ 15a SGB II](https://www.gesetze-im-internet.de/sgb_2/__15a.html) – was gilt, wenn keine Einigung zustande kommt
3. [Bundesregierung: Neue Grundsicherung löst Bürgergeld ab](https://www.bundesregierung.de/breg-de/aktuelles/neue-grundsicherung-2399562) – die Rechtslage seit 1. Juli 2026

Der Ablauf in fünf Phasen ist ein vereinfachtes Schema. Frau A. und Herr B. sind erfundene Figuren. Die Vorgaben Ihres Jobcenters gehen vor.

Die fotorealistischen Bilder wurden für diese Lernseite mit KI erstellt. Die deutschen Tonspuren wurden mit Piper erzeugt und werden aus dem Kurs geladen.
