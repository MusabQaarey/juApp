import { useCallback, useEffect, useMemo, useState } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { TabView, TabBar, SceneMap } from 'react-native-tab-view';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';

import ClubGrid from '../components/clubs/ClubGrid';
import QueueTable from '../components/clubs/QueueTable';
import ManageClubsTable from '../components/clubs/ManageClubsTable';
import ClubFormModal from '../components/clubs/ClubFormModal';
import DeleteConfirmModal from '../components/clubs/DeleteConfirmModal';
import SearchHeader from '../components/clubs/SearchHeader';
import AppHeader from '../components/UI/AppHeader';
import ClubViewModal from '../components/clubs/ClubViewModal';

const { width } = Dimensions.get('window');

const CLUBS_KEY = 'clubs_list_v1';
const QUEUE_KEY = 'club_queue_v1';

type Club = {
  id: number;
  name: string;
  leader: string;
  members: number;
  about: string;
  image: string | null;
};

type QueueItem = {
  id: number;
  student: string;
  batch: string;
  request: string;
};

type ClubValues = Omit<Club, 'id'> & { members?: number | string };

// Utility function to load data from AsyncStorage
async function load<T = any>(key: string, fallback: T[] = []): Promise<T[]> {
  try {
    const j = await AsyncStorage.getItem(key);
    return j ? (JSON.parse(j) as T[]) : fallback;
  } catch {
    return fallback;
  }
}

async function save<T = any>(key: string, value: T): Promise<void> {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

function ClubsScreen() {
  const router = useRouter();

  // create/edit/delete state
  const [clubs, setClubs] = useState<Club[]>([]);
  const [queue, setQueue] = useState<QueueItem[]>([]);
  const [createOpen, setCreateOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [editingClub, setEditingClub] = useState<Club | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deletingClub, setDeletingClub] = useState<Club | null>(null);

  // shared search
  const [searchQuery, setSearchQuery] = useState('');

  const [index, setIndex] = useState(0);
  const [routes] = useState([
    { key: 'list',  title: 'List of clubs' },
    { key: 'queue', title: 'Approval Queue' },
    { key: 'manage', title: 'Manage Clubs' },
  ]);

  // view modal state (for blue info button)
  const [viewOpen, setViewOpen] = useState(false);
  const [viewingClub, setViewingClub] = useState<Club | null>(null);

  const seed = useCallback(async () => {
    const cs = await load(CLUBS_KEY);
    const qs = await load(QUEUE_KEY);
    if (cs.length === 0) {
      await save(CLUBS_KEY, [
        { id: 1, name: 'Software Development', leader: 'Mustafa', members: 200, about: 'Build modern websites', image: null },
        { id: 2, name: 'AI', leader: 'Ali', members: 120, about: 'AI & ML projects', image: null },
        { id: 3, name: 'Full stack', leader: 'Ali', members: 200, about: 'React/Node/Postgres', image: null },
        { id: 4, name: 'Multimedia', leader: 'Epyan', members: 78, about: 'Design & Video', image: null },
      ]);
    }
    if (qs.length === 0) {
      await save(QUEUE_KEY, [
        { id: 101, student: 'Dacar', batch: 'B13', request: 'AI' },
        { id: 102, student: 'Abdi',  batch: 'B14', request: 'Software dev' },
        { id: 103, student: 'Ahemd', batch: 'B15', request: 'Full stack' },
        { id: 104, student: 'Abdi',  batch: 'B16', request: 'Multimedia' },
      ]);
    }
  }, []);

  const refresh = useCallback(async () => {
    setClubs(await load(CLUBS_KEY));
    setQueue(await load(QUEUE_KEY));
  }, []);

  useEffect(() => { (async () => { await seed(); await refresh(); })(); }, [seed, refresh]);

  // queue actions (single)
  const approve = (id: string | number) => {
    (async () => {
      const numId = typeof id === 'string' ? Number(id) : id;
      const q = await load(QUEUE_KEY);
      const picked = q.find(x => x.id === numId);
      await save(QUEUE_KEY, q.filter(x => x.id !== numId));
      if (picked) {
        const c = await load(CLUBS_KEY);
        const nextId = c.length ? Math.max(...c.map(x => x.id || 0)) + 1 : 1;
        c.push({ id: nextId, name: picked.request, leader: '—', members: 0, about: '', image: null });
        await save(CLUBS_KEY, c);
      }
      await refresh();
    })();
  };
  const reject = (id: string | number) => {
    (async () => {
      const numId = typeof id === 'string' ? Number(id) : id;
      const q = await load(QUEUE_KEY);
      await save(QUEUE_KEY, q.filter(x => x.id !== numId));
      await refresh();
    })();
  };
  const approveMany = (ids: (string | number)[]) => {
    (async () => {
      if (!ids || !ids.length) return;
      const numIds = ids.map(id => typeof id === 'string' ? Number(id) : id);
      const q = await load(QUEUE_KEY);
      const picked = q.filter(x => numIds.includes(x.id));
      await save(QUEUE_KEY, q.filter(x => !numIds.includes(x.id))); // remove selected

      if (picked.length) {
        const c = await load(CLUBS_KEY);
        let nextId = c.length ? Math.max(...c.map(x => x.id || 0)) + 1 : 1;
        picked.forEach(p => {
          c.push({
            id: nextId++,
            name: p.request,
            leader: '—',
            members: 0,
            about: '',
            image: null,
          });
        });
        await save(CLUBS_KEY, c);
        await refresh();
      }
    })();
  };

  const rejectMany = (ids: (string | number)[]) => {
    (async () => {
      if (!ids || !ids.length) return;
      const numIds = ids.map(id => typeof id === 'string' ? Number(id) : id);
      const q = await load(QUEUE_KEY);
      await save(QUEUE_KEY, q.filter(x => !numIds.includes(x.id)));
      await refresh();
    })();
  };

  // manage actions
  const createClub = async (values: ClubValues) => {
    const c = await load<Club>(CLUBS_KEY);
    const nextId = c.length ? Math.max(...c.map(x => x.id || 0)) + 1 : 1;
    c.push({
      id: nextId,
      name: values.name,
      leader: values.leader,
      members: values.members ? Number(values.members) : 0,
      about: values.about,
      image: values.image ?? null,
    });
    await save(CLUBS_KEY, c);
    await refresh();
  };

  const startEdit = (club: Club) => { setEditingClub(club); setEditOpen(true); };

  const saveEdit = async (values: Partial<ClubValues>) => {
    if (!editingClub) return;
    const c = await load<Club>(CLUBS_KEY);
    const next = c.map(x =>
      x.id === editingClub.id
        ? { ...editingClub, ...values, members: values.members !== undefined ? Number(values.members) : editingClub.members }
        : x
    );
    await save(CLUBS_KEY, next);
    setEditOpen(false); setEditingClub(null);
    await refresh();
  };

  const askDelete = (club: Club) => { setDeletingClub(club); setDeleteOpen(true); };

  const doDelete = async () => {
    if (!deletingClub) return;
    const c = await load<Club>(CLUBS_KEY);
    await save(CLUBS_KEY, c.filter(x => x.id !== deletingClub.id));
    setDeleteOpen(false); setDeletingClub(null);
    await refresh();
  };

  // view handler (for blue info button)
  const onView = (club: Club) => { setViewingClub(club); setViewOpen(true); };

  // filters
  const listFilter = (c: Club) =>
    !searchQuery ||
    c.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.about?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    String(c.members ?? '').includes(searchQuery);

  const queueFilter = (q: QueueItem) =>
    !searchQuery ||
    q.student?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    q.batch?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    q.request?.toLowerCase().includes(searchQuery.toLowerCase());

  const manageFilter = listFilter;

  const renderScene = useMemo(() => SceneMap({
    list:   () => <ClubGrid title="List of clubs" clubs={clubs.filter(listFilter) as any} onView={onView} />,
    queue:  () => (
      <QueueTable
        data={queue.filter(queueFilter) as any}
        onApprove={approve}
        onReject={reject}
        onApproveMany={approveMany}
        onRejectMany={rejectMany}
      />
    ),
    manage: () => (
      <ManageClubsTable
        data={clubs.filter(manageFilter) as any}
        searchQuery={searchQuery}
        onCreate={() => setCreateOpen(true)}
        onEdit={startEdit}
        onDelete={askDelete}
        onView={onView}   // <<— wire info button here
      />
    ),
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }), [clubs, queue, searchQuery]);

  const searchTitle = ['Clubs', 'Approval Queue', 'Manage Clubs'][index] || 'Clubs';
  const searchPlaceholder = ['Search clubs...', 'Search requests...', 'Search clubs...'][index] || 'Search...';

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      {/* Reusable app header */}
      <AppHeader
        title="Clubs"
        onBack={() => router.back()}
        onNotificationsPress={() => {}}
        onProfilePress={() => {}}
        RightComponent={() => null}
        style={{}}
      />

      {/* search header */}
      <SearchHeader
        value={searchQuery}
        onChange={setSearchQuery}
        title={searchTitle}
        placeholder={searchPlaceholder}
      />

      {/* tabs */}
      <TabView
        navigationState={{ index, routes }}
        renderScene={renderScene}
        onIndexChange={setIndex}
        initialLayout={{ width }}
        renderTabBar={(props: any) => (
          <TabBar
            {...props}
            scrollEnabled
            indicatorStyle={styles.indicator}
            style={styles.tabbar}
            tabStyle={{ width: 'auto' }}
            renderLabel={({ route, focused }: { route: { key: string; title: string }; focused: boolean }) => (
              <Text style={[styles.tabLabel, focused && styles.tabLabelActive]}>{route.title}</Text>
            )}
          />
        )}
      />

      {/* modals */}
      <ClubFormModal
        visible={createOpen}
        mode="create"
        initialValues={{ name: '', leader: '', about: '', image: null, members: 0 }}
        onClose={() => setCreateOpen(false)}
        onSubmit={createClub}
      />
      {editingClub && (
        <ClubFormModal
          visible={editOpen}
          mode="edit"
          initialValues={editingClub}
          onClose={() => { setEditOpen(false); setEditingClub(null); }}
          onSubmit={saveEdit}
        />
      )}
      <DeleteConfirmModal
        visible={deleteOpen}
        title="Delete Club"
        message="Are you sure you want to delete this club? This action cannot be undone."
        confirmText="Delete"
        onCancel={() => setDeleteOpen(false)}
        onConfirm={doDelete}
      />

      <ClubViewModal
        visible={viewOpen}
        club={viewingClub}
        onClose={() => { setViewOpen(false); setViewingClub(null); }}
      />
    </View>
  );
}

export default ClubsScreen;

const styles = StyleSheet.create({
  tabbar: { 
    backgroundColor: '#0C8806', 
    borderBottomWidth: 1, 
    borderBottomColor: '#E5E7EB', 
    elevation: 0 
  },
  indicator: { 
    height: 3, 
    backgroundColor: '#2563EB', 
    borderRadius: 2 
  },
  tabLabel: { 
    color: '#ffffffff', 
    fontWeight: '600', 
    fontSize: 13, 
    textTransform: 'none', 
    paddingHorizontal: 8 
  },
  tabLabelActive: { 
    color: '#111827' 
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f9fafb',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#1f2937',
    textAlign: 'center',
  },
  text: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
    lineHeight: 24,
  },
});
