import React from 'react';

import {
  AnnouncementModalBase,
  AnnouncementModalBaseProps,
} from './CreateAnnouncementModal';

type EditAnnouncementModalProps = Omit<
  AnnouncementModalBaseProps,
  'title' | 'submitLabel' | 'imageLabel' | 'imageCta'
>;

const EditAnnouncementModal = (props: EditAnnouncementModalProps) => (
  <AnnouncementModalBase
    {...props}
    title="Edit Announcement"
    submitLabel="Save Changes"
    imageLabel="Image"
    imageCta="Change Image"
  />
);

export default EditAnnouncementModal;



