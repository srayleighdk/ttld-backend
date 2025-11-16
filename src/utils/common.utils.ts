import * as encryptionService from 'src/service/encrypt.service';
import { TblHoSoUngVien } from 'src/entity/sql/TblHoSoUngVien.entity';
import { TblM28Biendong } from 'src/entity/sql/TblM28Biendong.entity';

export function getFirstAndLastDay(input) {
  const year = Number(input.split('-')[0]);
  const month = Number(input.split('-')[1]);
  const firstDay = new Date(Date.UTC(year, month - 1, 1));
  const lastDay = new Date(Date.UTC(year, month, 0));
  return {
    firstDay: firstDay.toISOString().split('T')[0],
    lastDay: lastDay.toISOString().split('T')[0],
  };
}

export const ConvertAddRess = (data: any) => {
  const output = data.map(({ id, brand, name, min_stock, doorId, active }) => ({
    id,
    brand: brand,
    active: active,
    name: name,
    min_stock: min_stock,
    doorId: doorId,
  }));
  return output;
};

export const CheckEmpty = (value) => {
  if (
    value === null ||
    value?.toString().trim() === '' ||
    value === undefined
  ) {
    return true;
  } else {
    return false;
  }
};

export const transformInputToMenu = (input) => {
  const menuList = [];
  // Create a map to store menu items by their IDs
  const menuMap = new Map();
  // Iterate through each item in the input data
  for (const item of input) {
    const {
      idMenu,
      title,
      description,
      parentId,
      idController,
      idAction,
      controllerActive,
      href,
      displayOrder,
      groupLevel,
      createdDate,
      createdBy,
      modifiredDate,
      modifiredBy,
      status,
      showOnline,
    } = item;
    // Create a new menu item
    const menuItem = {
      idMenu,
      title,
      description,
      parentId,
      idController,
      idAction,
      controllerActive,
      href,
      displayOrder,
      groupLevel,
      createdDate,
      createdBy,
      modifiredDate,
      modifiredBy,
      status,
      showOnline,
      children: [],
    };
    // If the item has a parentId, find the corresponding menu item
    if (parentId !== null) {
      const parentMenu = menuMap.get(parentId);
      if (parentMenu) {
        parentMenu.children.push(menuItem);
      }
    } else {
      // If it doesn't have a parentId, add it to the menuList
      menuList.push(menuItem);
    }
    // Store the menu item in the map
    menuMap.set(idMenu, menuItem);
  }
  return menuList;
};

export function groupAndSortMenu(data) {
  // Group items by parentId
  const grouped = data.reduce((acc, item) => {
    const parentId = item.parentId || 'root';
    if (!acc[parentId]) {
      acc[parentId] = [];
    }
    acc[parentId].push(item);
    return acc;
  }, {});

  // Sort each group by displayOrder
  for (let key in grouped) {
    grouped[key].sort((a, b) => a.displayOrder - b.displayOrder);
  }

  function buildMenu(parentId = 'root') {
    if (!grouped[parentId]) {
      return [];
    }
    return grouped[parentId].map((item) => {
      const children = buildMenu(item.idMenu);
      if (children.length) {
        item.children = children;
      }
      return item;
    });
  }

  return buildMenu();
}
// export function buildTree(data) {
//   const root = [];
//   const stack = [];

//   data.forEach((item) => {
//     const { thutu } = item;

//     if (thutu === 'a' || thutu === 'b' || thutu === 'c') {
//       // Check the most recent parent in the stack to append the child
//       let parent = stack[stack.length - 1];
//       parent?.children.push({ ...item, children: [] });
//     } else {
//       // New parent item, create an entry
//       const newItem = { ...item, children: [] };

//       // If it's a level-down thutu (e.g. "1.1" or "2.1"), push to the children of last parent
//       if (stack.length > 0 && item.thutu.includes('.')) {
//         stack[stack.length - 1]?.children.push(newItem);
//       } else {
//         // Otherwise, push it to the root (or next-level root)
//         root.push(newItem);
//       }

//       // Keep track of this item as the last parent
//       stack.push(newItem);
//     }

//     // Clean up stack based on hierarchy
//     while (stack.length > 0 && item.thutu <= stack[stack.length - 1].thutu) {
//       stack.pop();
//     }
//   });

//   return root;
// }
// export function buildHierarchy(data) {
//   const hierarchy = [];
//   const thutuMap = {};

//   // Iterate over the input list to build the hierarchy
//   data.forEach((item) => {
//     const { thutu } = item;

//     // Handle the hierarchy based on thutu value
//     if (thutu.includes('.')) {
//       // Nested children like 1.1, 2.1
//       const parentThutu = thutu.split('.').slice(0, -1).join('.');
//       if (thutuMap[parentThutu]) {
//         thutuMap[parentThutu].children.push({ ...item, children: [] });
//         thutuMap[thutu] =
//           thutuMap[parentThutu].children[
//             thutuMap[parentThutu].children.length - 1
//           ];
//       }
//     } else if (thutu === 'a' || thutu === 'b' || thutu === 'c') {
//       // These should be added to the most recent parent node
//       const lastParent = hierarchy[hierarchy.length - 1];
//       if (lastParent) {
//         lastParent.children.push({ ...item, children: [] });
//       }
//     } else {
//       // It's a top-level parent item
//       hierarchy.push({ ...item, children: [] });
//       thutuMap[thutu] = hierarchy[hierarchy.length - 1];
//     }
//   });

//   return hierarchy;
// }
export const flattenMenu = (items) => {
  let result = [];

  items.forEach((item) => {
    // Copy item properties excluding 'children'
    let newItem = { ...item };
    delete newItem.children;
    result.push(newItem);
    // Recursively flatten children if present
    if (item.children && item.children.length > 0) {
      result = result.concat(flattenMenu(item.children));
    }
  });

  return result;
};
export function convertDataUngVien(
  inputArray: TblHoSoUngVien[],
  encryptionService: encryptionService.EncryptionService,
) {
  return inputArray.map((inputData: TblHoSoUngVien) => {
    delete inputData.avatar;
    return {
      ...inputData,
      // uvPassword: encryptionService.decrypt(
      //   process.env.ENCRYPT_SECRET_KEY,
      //   inputData.uvPassword,
      // ),
      uvPassword:
        encryptionService.decrypt(
          process.env.ENCRYPT_SECRET_KEY,
          inputData.uvPassword,
        ) !== ''
          ? encryptionService.decrypt(
              process.env.ENCRYPT_SECRET_KEY,
              inputData.uvPassword,
            )
          : inputData.uvPassword,
      uvnvNganhnghe: inputData.uvnvNganhnghe
        ? inputData.uvnvNganhnghe.nganhTen
        : null,
      uvnvNganhngheId: inputData.uvnvNganhnghe
        ? inputData.uvnvNganhnghe.nganhId
        : null,
      uvcmTrinhdo: inputData.uvcmTrinhdo
        ? inputData.uvcmTrinhdo.hocvanTen
        : null,
      uvcmTrinhdoId: inputData.uvcmTrinhdo
        ? inputData.uvcmTrinhdo.hocvanId
        : null,
      uvDoituongchinhsach: inputData.uvDoituongchinhsach
        ? inputData.uvDoituongchinhsach.dtcsTen
        : null,
      uvDoituongchinhsachId: inputData.uvDoituongchinhsach
        ? inputData.uvDoituongchinhsach.dtcsId
        : null,
      uvnvThoigian: inputData.uvnvThoigian
        ? inputData.uvnvThoigian.tenThoigian
        : null,
      uvnvThoigianId: inputData.uvnvThoigian
        ? inputData.uvnvThoigian.maThoigian
        : null,
      uvnvVitrimongmuon: inputData.uvnvVitrimongmuon
        ? inputData.uvnvVitrimongmuon.tenChucDanh
        : null,
      uvnvVitrimongmuonid: inputData.uvnvVitrimongmuon
        ? inputData.uvnvVitrimongmuon.maChucDanh
        : null,
      uvHonnhan: inputData.uvHonnhan ? inputData.uvHonnhan.ttHonNhan : null,
      uvHonnhanId: inputData.uvHonnhan ? inputData.uvHonnhan.idTtHonNhan : null,
      idDanToc: inputData.idDanToc ? inputData.idDanToc.idDt : null,
      tenDanToc: inputData.idDanToc ? inputData.idDanToc.tenDt : null,
      uvTinhtrangtantat: inputData.uvTinhtrangtantat
        ? inputData.uvTinhtrangtantat.tantatTen
        : null,
      uvTinhtrangtantatId: inputData.uvTinhtrangtantat
        ? inputData.uvTinhtrangtantat.tantatId
        : null,
      uvnvHinhthuccongty: inputData.uvnvHinhthuccongty
        ? inputData.uvnvHinhthuccongty.tenHinhthuc
        : null,
      uvnvHinhthuccongtyId: inputData.uvnvHinhthuccongty
        ? inputData.uvnvHinhthuccongty.maHinhthuc
        : null,
      tblVieclamUngViens: inputData.tblVieclamUngViens,
    };
  });
}

export function convertDataUngVienId(
  inputData: TblHoSoUngVien,
  encryptionService: any,
) {
  {
    // (inputData.avatar !== null || inputData.avatar !== undefined) &&
    delete inputData.avatar;
    return {
      ...inputData,
      uvPassword:
        encryptionService.decrypt(
          process.env.ENCRYPT_SECRET_KEY,
          inputData.uvPassword,
        ) !== ''
          ? encryptionService.decrypt(
              process.env.ENCRYPT_SECRET_KEY,
              inputData.uvPassword,
            )
          : inputData.uvPassword,
      uvnvNganhnghe: inputData.uvnvNganhnghe
        ? inputData.uvnvNganhnghe.nganhTen
        : null,
      uvnvNganhngheId: inputData.uvnvNganhnghe
        ? inputData.uvnvNganhnghe.nganhId
        : null,
      uvcmTrinhdo: inputData.uvcmTrinhdo
        ? inputData.uvcmTrinhdo.hocvanTen
        : null,
      uvcmTrinhdoId: inputData.uvcmTrinhdo
        ? inputData.uvcmTrinhdo.hocvanId
        : null,
      uvDoituongchinhsach: inputData.uvDoituongchinhsach
        ? inputData.uvDoituongchinhsach.dtcsTen
        : null,
      uvDoituongchinhsachId: inputData.uvDoituongchinhsach
        ? inputData.uvDoituongchinhsach.dtcsId
        : null,
      uvnvThoigian: inputData.uvnvThoigian
        ? inputData.uvnvThoigian.tenThoigian
        : null,
      uvnvThoigianId: inputData.uvnvThoigian
        ? inputData.uvnvThoigian.maThoigian
        : null,
      uvnvVitrimongmuon: inputData.uvnvVitrimongmuon
        ? inputData.uvnvVitrimongmuon.tenChucDanh
        : null,
      uvnvVitrimongmuonid: inputData.uvnvVitrimongmuon
        ? inputData.uvnvVitrimongmuon.maChucDanh
        : null,
      uvHonnhan: inputData.uvHonnhan ? inputData.uvHonnhan.ttHonNhan : null,
      uvHonnhanId: inputData.uvHonnhan ? inputData.uvHonnhan.idTtHonNhan : null,
      idDanToc: inputData.idDanToc ? inputData.idDanToc.idDt : null,
      tenDanToc: inputData.idDanToc ? inputData.idDanToc.tenDt : null,
      uvTinhtrangtantat: inputData.uvTinhtrangtantat
        ? inputData.uvTinhtrangtantat.tantatTen
        : null,
      uvTinhtrangtantatId: inputData.uvTinhtrangtantat
        ? inputData.uvTinhtrangtantat.tantatId
        : null,
      uvnvHinhthuccongty: inputData.uvnvHinhthuccongty
        ? inputData.uvnvHinhthuccongty.tenHinhthuc
        : null,
      uvnvHinhthuccongtyId: inputData.uvnvHinhthuccongty
        ? inputData.uvnvHinhthuccongty.maHinhthuc
        : null,
      tblVieclamUngViens: inputData.tblVieclamUngViens,
    };
  }
}

export function normalizeVietnamese(str) {
  const accents = [
    { base: 'a', letters: ['á', 'à', 'ả', 'ã', 'ạ'] },
    { base: 'e', letters: ['é', 'è', 'ẻ', 'ẽ', 'ẹ'] },
    { base: 'i', letters: ['í', 'ì', 'ỉ', 'ĩ', 'ị'] },
    { base: 'o', letters: ['ó', 'ò', 'ỏ', 'õ', 'ọ'] },
    { base: 'u', letters: ['ú', 'ù', 'ủ', 'ũ', 'ụ'] },
    { base: 'y', letters: ['ý', 'ỳ', 'ỷ', 'ỹ', 'ỵ'] },
  ];

  for (const { base, letters } of accents) {
    for (const letter of letters) {
      str = str.replace(new RegExp(letter, 'g'), base);
    }
  }

  return str.toLowerCase(); // Make the search case-insensitive
}
// if (search !== undefined && search !== null && search !== '') {
//   const formattedSearch = search.trim().replace(/\s+/g, ' ');
//   query = query.where(`x.tenTg LIKE N'%${formattedSearch}%'`);
// }
// ////////////////////////////////////////
// const lastItem = await this.uow
//         .TbDmLoaiHinhNoilamviecRepo()
//         .createQueryBuilder('item')
//         .orderBy('item.id', 'DESC')
//         .getOne();
//       if (lastItem) {
//         _item.id = lastItem.id + 1;
//       } else {
//         _item.id = 1;
//       }

export function convertToTblM28Biendong(inputData: any): TblM28Biendong {
  const entityData = new TblM28Biendong();

  entityData.createdBy = inputData.createdBy || null;
  entityData.modifiredBy = inputData.modifiredBy || null;
  entityData.idDn = inputData.idDn || null;
  entityData.ngaylap = inputData.ngaylap
    ? new Date(inputData.ngaylap)
    : new Date();
  entityData.displayOrder = inputData.displayOrder || 0;
  entityData.idUv = inputData.idUv || null;
  entityData.maphieu = inputData.maphieu || '';
  entityData.masoBhxh = inputData.masoBhxh || null;
  entityData.idBacHoc = inputData.idBacHoc || null;
  entityData.chkCnktKhongBang = inputData.chkCnktKhongBang || false;
  entityData.chkCcn3thang = inputData.chkCcn3thang || false;
  entityData.chkCcnSocap = inputData.chkCcnSocap || false;
  entityData.chkTrungcap = inputData.chkTrungcap || false;
  entityData.chkCaodang = inputData.chkCaodang || false;
  entityData.chkDaihocSdh = inputData.chkDaihocSdh || false;
  entityData.idLoaiDhld = inputData.idLoaiDhld || null;
  entityData.ngayHdld = inputData.ngayHdld
    ? new Date(inputData.ngayHdld)
    : new Date();
  entityData.ngayHieuluc = inputData.ngayHieuluc
    ? new Date(inputData.ngayHieuluc)
    : new Date();
  entityData.idTinhtrangHd = inputData.idTinhtrangHd || 0;
  entityData.idChucdanh = inputData.idChucdanh || 0;
  entityData.idLoaiBh = inputData.idLoaiBh || 0;
  entityData.ngayBaohiem = inputData.ngayBaohiem
    ? new Date(inputData.ngayBaohiem)
    : new Date();
  entityData.mucluongchinh = inputData.mucluongchinh || 0;
  entityData.mucluongBhtn = inputData.mucluongBhtn || 0;
  entityData.thoigianBhtn = inputData.thoigianBhtn || 0;
  entityData.chkNhanvienmoi = inputData.chkNhanvienmoi || false;
  entityData.ngayBatdau = inputData.ngayBatdau
    ? new Date(inputData.ngayBatdau)
    : new Date();
  entityData.ngayThoiviec = inputData.ngayThoiviec
    ? new Date(inputData.ngayThoiviec)
    : new Date();
  entityData.idLydoNghi = inputData.idLydoNghi || 0;
  entityData.ghichu = inputData.ghichu || null;
  entityData.startDate = inputData.startDate
    ? new Date(inputData.startDate)
    : null;
  entityData.endDate = inputData.endDate ? new Date(inputData.endDate) : null;
  entityData.idphieu03 = inputData.idphieu03 || null;
  entityData.status = inputData.status || false;
  entityData.hoten = inputData.hoTenUv || '';
  entityData.ngaysinh = inputData.ngaySinhUv
    ? new Date(inputData.ngaySinhUv)
    : new Date();
  entityData.idGioitinh = inputData.uvGioitinh || 0;
  entityData.idDantoc = inputData.dantocId || 0;
  entityData.soCmnd = inputData.soCmndUv || '';

  return entityData;
}
