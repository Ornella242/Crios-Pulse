<?php

namespace App\Http\Controllers\Api;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Log;


use Illuminate\Http\Request;

class ContactController extends Controller
{
    public function sendEmail(Request $request)
    {
        // Validation des données
       $validatedData= $request->validate([
            'firstName' => 'required|string|max:255',
            'lastName' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'whatsapp' => 'required|string|max:20',
            'subject' => 'required|string|max:255',
            'message' => 'required|string',
            
        ]);

    // return response()->json($validatedData);
        // Envoi de l'e-mail
        try {
            // Envoi de l'e-mail
            Mail::send('emails.contact', array_merge($validatedData, ['userMessage' => $validatedData['message']]), function($message) use ($validatedData) {
                $message->to('fifamimi242@gmail.com')
                        ->subject('Nouvelle commande de site');
            });

            return response()->json(['flash_message' => 'E-mail envoyé avec succès!'], 200);
        } catch (\Exception $e) {
            // Log::debug('message: ', 'Erreur lors de l\'envoi de l\'e-mail: ' . $e->getMessage());
            return response()->json(['flash_message' => 'Erreur lors de l\'envoi de l\'e-mail.'], 500);
        }

        return response()->json(['message' => 'E-mail envoyé avec succès'], 200);
    }
}
