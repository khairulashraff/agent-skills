import { store } from './store.js';
import { ApiError } from './errors.js';

export function listMembers() {
  return store.members;
}

export function inviteMember(name, email) {
  const member = { id: `m_${store.members.length + 1}`, name, email, role: 'member' };
  store.members.push(member);
  return member;
}

// The member loses access. Their projects stay in the organization, and an admin can invite them again.
export function removeMember(memberId) {
  const index = store.members.findIndex((m) => m.id === memberId);
  if (index === -1) throw new ApiError(404, 'MEMBER_NOT_FOUND');
  if (store.members[index].role === 'admin') throw new ApiError(409, 'LAST_ADMIN');
  store.members.splice(index, 1);
}
