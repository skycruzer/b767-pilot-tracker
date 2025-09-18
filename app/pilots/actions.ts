'use server'

import { createServerComponentClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function createPilotAction(data: any) {
  const supabase = await createServerComponentClient()

  const { data: pilot, error } = await supabase
    .from('pilots')
    .insert(data)
    .select()
    .single()

  if (error) {
    throw error
  }

  revalidatePath('/pilots')
  return pilot
}

export async function updatePilotAction(id: string, data: any) {
  const supabase = await createServerComponentClient()

  const { data: pilot, error } = await supabase
    .from('pilots')
    .update(data)
    .eq('id', id)
    .select()
    .single()

  if (error) {
    throw error
  }

  revalidatePath('/pilots')
  revalidatePath(`/pilots/${id}`)
  return pilot
}

export async function deletePilotAction(id: string) {
  const supabase = await createServerComponentClient()

  const { error } = await supabase
    .from('pilots')
    .delete()
    .eq('id', id)

  if (error) {
    throw error
  }

  revalidatePath('/pilots')
  return true
}