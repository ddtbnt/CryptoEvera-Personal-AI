'use strict';
const {contextBridge,ipcRenderer}=require('electron');
const call=(ch,...a)=>ipcRenderer.invoke(ch,...a);
contextBridge.exposeInMainWorld('cepa',{
  getState:()=>call('state:get'),
  chooseWorkspace:()=>call('workspace:choose'),
  createWorkspace:name=>call('workspace:create',name),
  importFiles:()=>call('workspace:importFiles'),
  preview:id=>call('file:preview',id),
  reveal:id=>call('file:reveal',id),
  search:q=>call('search:query',q),
  newConversation:()=>call('conversation:new'),
  selectConversation:id=>call('conversation:select',id),
  deleteConversation:id=>call('conversation:delete',id),
  send:q=>call('chat:send',q),
  hardware:()=>call('hardware:get'),
  intelligence:()=>call('intelligence:get'),
  selectModel:id=>call('intelligence:selectModel',id),
  applyTemplate:id=>call('project:applyTemplate',id),
  aiStatus:()=>call('ai:status'),
  updateSettings:p=>call('settings:update',p),
  cancelJob:id=>call('jobs:cancel',id),
  retryJob:id=>call('jobs:retry',id),
  contextPreview:(ids,q)=>call('context:preview',ids,q),
  contextExport:(ids,q)=>call('context:export',ids,q),
  onState:fn=>ipcRenderer.on('state:changed',(_e,s)=>fn(s))
});
