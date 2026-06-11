
/**
 * Write a API Client provider that exposes, a hook that returns a singleton axios client initialised with base url
 * and other configurations like timeouts and all.
 * it should expose two setter callbacks that can be called from subsequent providers or components to set user context and auth token
 * that the api client should auto insert in authorisation header
 * 
 * logout method can destroy the session
 */