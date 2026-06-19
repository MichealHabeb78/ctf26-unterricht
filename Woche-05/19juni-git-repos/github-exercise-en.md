## 1. Connect a local project to GitHub

1. Which command do you use at the very beginning in your project folder to initialize a project with Git?

2. Which command stores the URL of your new GitHub repository locally under the default name `origin`?

3. How can you check in the terminal whether the remote connection `origin` has been successfully set for fetch and push?

4. What exactly does the command `git branch -M main` do before you upload your local changes for the first time?

5. Which command uploads your `main` branch to GitHub for the first time and links the local branch to the remote branch?



---

## 2. Clone an existing repository

6. Which command gives you a complete working copy of an existing online project on your computer?

7. After a successful clone, do you still need to run `git remote add origin` yourself? Why?

8. Why is the `git clone` command much better for working with Git than downloading a simple ZIP file from GitHub?



---

## 3. The standard workflow: save and transfer changes

9. Which command should you use regularly to check which files were changed and which branch you are currently on?

10. You changed a file. Which command stages this change so it can be included in the next commit?

11. How do you save your staged changes locally as a fixed development step and label it with the message "First commit"?

12. True or false: The `git commit` command uploads your files directly to GitHub. Briefly explain.

13. Which command finally transfers your locally saved commits to the remote repository?

14. What is the command to push your local changes specifically to a new feature branch named `feature-login`?



---

## 4. Retrieve updates from GitHub

15. Which cautious command fetches new information from the remote repository WITHOUT immediately integrating it into your local code?

16. When is it especially useful to use `git fetch`?

17. How does the command `git pull origin main` differ from `git fetch` in how it works?

18. Which command can you use after a `git fetch` to display the history clearly so you can review the status before integrating?



---

## 5. Branches and conflict resolution

19. Which command creates a completely new local branch named `feature-readme` and switches directly to it at the same time?

20. You had a simple merge conflict, manually removed the conflict markers (`<<<<<<< HEAD`), and saved the file. Which two commands do you run to complete the conflict resolution?