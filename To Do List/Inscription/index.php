<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="css/styles.css">
    <title>Inscription _ To-do-list</title>
</head>
<body>
 
    <form action="">
        <h1>INSCRIPTION</h1>
        <hr>
        <label for="name"></label>
        <input type="text" id="name" name="name" placeholder="Entrez votre Nom" required><br>
        <label for="firstname"></label>
        <input type="text" id="firstname" name="firstname" placeholder="Entrez votre Prenom" required><br>
        <label for="email"></label>
        <input type="email" id="email" name="email" placeholder="Entrez votre Email" required><br>
        <label for="password"></label>
        <input type="password" id="password" name="password" placeholder="Entrez votre Mot de passe" required><br>
        <label for="passwordconf"></label>
        <input type="password" id="passwordconf" name="passwordconf" placeholder="Confirmer votre Mot de passe" required><br>

        <input type="submit" value="Valider">
        <p>Vous avez déjà un compte ? <a href="../Connexion/index.html"><br>Se connecter</a></p>
    </form>

    
</body>
</html>