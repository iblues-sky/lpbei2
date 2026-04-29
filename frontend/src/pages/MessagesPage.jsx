import { useState, useEffect } from 'react';
import { messageAPI } from '../services/api';
import Card from '../components/Card';
import Button from '../components/Button';
import { Input, Textarea } from '../components/FormComponents';
import { SkeletonCard } from '../components/Skeleton';
import { Send, MessageCircle } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';

export const MessagesPage = () => {
  const [conversations, setConversations] = useState([]);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [messageText, setMessageText] = useState('');
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const userId = searchParams.get('id');
    if (userId) {
      setSelectedUserId(userId);
      fetchMessages(userId);
    }
    fetchConversations();
  }, [searchParams]);

  const fetchConversations = async () => {
    try {
      const response = await messageAPI.getConversations();
      setConversations(response.data.conversations);
    } catch (error) {
      console.error('Error fetching conversations', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchMessages = async (userId) => {
    try {
      const response = await messageAPI.getMessages(userId);
      setMessages(response.data.messages);
    } catch (error) {
      console.error('Error fetching messages', error);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!messageText.trim() || !selectedUserId) return;

    try {
      await messageAPI.sendMessage({
        recipientId: selectedUserId,
        message: messageText
      });
      setMessageText('');
      fetchMessages(selectedUserId);
    } catch (error) {
      console.error('Error sending message', error);
    }
  };

  if (loading) {
    return (
      <div>
        <h1 className="text-3xl font-bold mb-8">Messages</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => <SkeletonCard key={i} />)}
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Messages</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Conversations List */}
        <div>
          <h2 className="text-lg font-bold mb-4">Conversations</h2>
          <div className="space-y-2">
            {conversations.length === 0 ? (
              <Card>
                <p className="text-gray-600 text-center py-8">No conversations yet</p>
              </Card>
            ) : (
              conversations.map((conv, idx) => (
                <Card
                  key={idx}
                  hoverable
                  onClick={() => {
                    setSelectedUserId(conv.userId);
                    fetchMessages(conv.userId);
                  }}
                  className={`cursor-pointer ${selectedUserId === conv.userId ? 'bg-primary/10 border-primary' : ''}`}
                >
                  <div className="flex items-center gap-3">
                    <MessageCircle size={24} className="text-primary" />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold truncate">User {conv.userId.slice(0, 8)}</p>
                      <p className="text-sm text-gray-600 truncate">{conv.lastMessage}</p>
                    </div>
                    {conv.unreadCount > 0 && (
                      <span className="bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                        {conv.unreadCount}
                      </span>
                    )}
                  </div>
                </Card>
              ))
            )}
          </div>
        </div>

        {/* Messages View */}
        <div className="md:col-span-2">
          {selectedUserId ? (
            <Card>
              <div className="flex flex-col h-[500px]">
                <div className="flex-1 overflow-y-auto space-y-4 mb-4">
                  {messages.length === 0 ? (
                    <p className="text-gray-600 text-center py-8">No messages yet. Say hello!</p>
                  ) : (
                    messages.map((msg, idx) => (
                      <div key={idx} className={`flex ${msg.sender._id === localStorage.getItem('userId') ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-xs px-4 py-2 rounded-lg ${
                          msg.sender._id === localStorage.getItem('userId')
                            ? 'bg-primary text-white'
                            : 'bg-gray-200'
                        }`}>
                          <p>{msg.message}</p>
                          <p className="text-xs mt-1 opacity-70">
                            {new Date(msg.createdAt).toLocaleTimeString()}
                          </p>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                <form onSubmit={handleSendMessage} className="flex gap-2">
                  <Textarea
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    placeholder="Type a message..."
                    className="flex-1 resize-none"
                  />
                  <Button type="submit" size="sm">
                    <Send size={16} />
                  </Button>
                </form>
              </div>
            </Card>
          ) : (
            <Card>
              <div className="text-center py-12">
                <MessageCircle size={48} className="mx-auto text-gray-400 mb-4" />
                <p className="text-gray-600">Select a conversation to start messaging</p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default MessagesPage;
