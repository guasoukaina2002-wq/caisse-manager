<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class IsAdmin
{
    /**
     * L'adresse e-mail de l'unique administrateur de l'application.
     */
    private const ADMIN_EMAIL = 'admin@caisse-manager.test';

    /**
     * Vérifie que le header X-Admin-Email correspond à l'administrateur principal.
     * Tout autre utilisateur reçoit une erreur 403.
     */
    public function handle(Request $request, Closure $next): Response
    {
        $email = $request->header('X-Admin-Email');

        if (!$email || $email !== self::ADMIN_EMAIL) {
            return response()->json([
                'message' => 'Accès refusé. Vous n\'êtes pas autorisé à accéder à cette ressource.',
            ], 403);
        }

        return $next($request);
    }
}
