// src/services/contactService.js
import { supabase } from './supabase';

export const getContacts = async () => {
  const { data, error } = await supabase.from('contatos').select('*');
  if (error) throw error;
  return data;
};

export const getContact = async (id) => {
  const { data, error } = await supabase.from('contatos').select('*').eq('id', id).single();
  if (error) throw error;
  return data;
};

export const addContact = async (contact) => {
  // Remove formatação do telefone antes de enviar
  const contactToInsert = {
    ...contact,
    telefone: contact.telefone.replace(/\D/g, '')
  };
  
  const { data, error } = await supabase.from('contatos').insert([contactToInsert]).select('*');
  if (error) throw error;
  return data[0];
};

export const deleteContact = async (id) => {
  const { error } = await supabase.from('contatos').delete().eq('id', id);
  if (error) throw error;
};

export const updateContact = async (id, contact) => {
  // Remove a formatação do telefone antes de enviar
  const contactToUpdate = {
    ...contact,
    telefone: contact.telefone.replace(/\D/g, '')
  };
  
  const { error } = await supabase.from('contatos').update(contactToUpdate).eq('id', id);
  if (error) throw error;
};