<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
        body {
            font-family: Arial, sans-serif;
            background-color: #f6f6f6;
            margin: 0;
            padding: 20px;
        }
        .container {
            max-width: 600px;
            margin: 0 auto;
            background: #ffffff;
            border-radius: 8px;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
            padding: 20px;
        }
        h1 {
            color: #333333;
        }
        p {
            color: #555555;
            line-height: 1.5;
        }
        .footer {
            margin-top: 20px;
            font-size: 12px;
            color: #888888;
            text-align: center;
        }
        .highlight {
            color: #007bff; /* Couleur pour les éléments importants */
            font-weight: bold;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>Nouvelle commande de site</h1>
        <p><strong>Prénom:</strong> <span class="highlight">{{ $firstName }}</span></p>
        <p><strong>Nom:</strong> <span class="highlight">{{ $lastName }}</span></p>
        <p><strong>Email:</strong> <span class="highlight">{{ $email }}</span></p>
        <p><strong>Numéro WhatsApp:</strong> <span class="highlight">{{ $whatsapp }}</span></p>
        <p><strong>Sujet:</strong> <span class="highlight">{{ $subject }}</span></p>
        <p><strong>Message:</strong><br> <span class="highlight">{{ $userMessage }}</span></p>

        <div class="footer">
            <p>Crios Pulse</p>
        </div>
    </div>
</body>
</html>
