
## 1. Ein lokales Projekt mit GitHub verbinden

1. Welchen Befehl nutzt du ganz zu Beginn in deinem Projektordner, um ein Projekt mit Git zu initialisieren? 

2. Mit welchem Befehl speicherst du die URL deines neuen GitHub-Repositories lokal unter dem Standardnamen `origin`? 
<>

3. Wie kannst du im Terminal überprüfen, ob die Remote-Verbindung `origin` für Fetch und Push erfolgreich hinterlegt wurde? 


4. Was genau bewirkt der Befehl `git branch -M main`, bevor du deine lokalen Änderungen zum ersten Mal hochlädst? 


5. Welcher Befehl lädt deinen Branch `main` zum ersten Mal auf GitHub hoch und verknüpft den lokalen Branch mit dem Remote-Branch? 



---

## 2. Ein bestehendes Repository klonen

6. Mit welchem Kommando holst du dir eine vollständige Arbeitskopie eines bestehenden Online-Projekts auf deinen Rechner? 


7. Musst du nach einem erfolgreichen Klonen den Befehl `git remote add origin` noch einmal selbst ausführen? Warum? 


8. Warum ist der Befehl `git clone` für die Arbeit mit Git viel besser geeignet als das Herunterladen einer einfachen ZIP-Datei von GitHub? 



---

## 3. Der Standard-Ablauf: Änderungen speichern und übertragen

9. Welchen Befehl solltest du regelmäßig nutzen, um zu prüfen, welche Dateien verändert wurden und auf welchem Branch du dich befindest? 


10. Du hast eine Datei geändert. Mit welchem Befehl bereitest du diese Änderung vor, damit sie in den nächsten Commit aufgenommen wird? 


11. Wie speicherst du deine vorbereiteten Änderungen als festen Entwicklungsschritt lokal und versiehst ihn mit der Nachricht "Erster Commit"? 


12. Wahr oder falsch: Der Befehl `git commit` lädt deine Dateien direkt auf GitHub hoch. Begründe kurz. 


13. Welcher Befehl überträgt deine lokal gespeicherten Commits endgültig in das Remote-Repository? 


14. Wie lautet der Befehl, um deine lokalen Änderungen gezielt auf einen neuen Feature-Branch namens `feature-login` zu pushen? 



---

## 4. Updates von GitHub abrufen

15. Mit welchem vorsichtigen Befehl holst du neue Informationen vom Remote-Repository, OHNE diese sofort in deinen lokalen Code einzubauen? 


16. Wann ist es besonders sinnvoll, `git fetch` zu nutzen? 


17. Wie unterscheidet sich der Befehl `git pull origin main` in seiner Funktionsweise von `git fetch`? 


18. Mit welchem Befehl kannst du dir nach einem `git fetch` die Historie übersichtlich anzeigen lassen, um den Stand vor dem Integrieren zu prüfen? 



---

## 5. Branches und Konfliktbehebung

19. Mit welchem Befehl erstellst du lokal einen komplett neuen Branch namens `feature-readme` und wechselst gleichzeitig direkt in diesen Branch? 


20. Du hattest einen einfachen Merge-Konflikt, hast die störenden Konfliktmarker (`<<<<<<< HEAD`) manuell gelöscht und die Datei gespeichert. Mit welchen beiden Befehlen schließt du diesen Konflikt nun ab?